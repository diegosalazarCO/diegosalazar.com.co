/**
 * Where the viewer is pointing. Besides scroll it is the flight's only input, and each device has
 * its own way of giving it:
 *
 *  a mouse    its position on the screen
 *  a phone    how it is tipped, once the person has allowed motion sensors, and the finger for as
 *             long as it is on the glass
 *  neither    a slow drift, so a sheet held in the hand never hangs dead still
 *
 * The flight asks once per frame and reads the same two answers whatever the source: which way
 * the view leans, and where on the screen the lamp is being carried.
 */

/** What is steering right now. */
export type Source = 'pointer' | 'touch' | 'tilt';
/** Motion sensors. 'ask': the browser hands them over only after a tap (iOS). */
export type Tilt = 'unavailable' | 'ask' | 'on' | 'refused';

const POINTER_LINGER = 4000; // ms the lamp stays with a mouse that has stopped
const FINGER_LINGER = 1200; // ms it stays where a finger left it
const TILT_RANGE = 16; // degrees of tipping that lean the view all the way
const TILT_SETTLE = 6; // s for a new way of holding the phone to become the level one

/** iOS puts the sensors behind a prompt, asked for through a method no other browser has. */
const permission = (): (() => Promise<'granted' | 'denied'>) | undefined =>
  (DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<'granted' | 'denied'> }).requestPermission;

export class Steer {
  /** -1..1 across and up the screen: which way the view leans. Eased. */
  readonly view = { x: 0, y: 0 };
  /** Where the lamp is carried to, in the same units, and how firmly (0: left to its own sweep). */
  readonly lamp = { x: 0, y: 0, hold: 0 };
  /** The device is in the hand, not on a desk: it has no pointer that hovers. */
  readonly handheld = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  /** Something is actively steering, as opposed to resting or drifting. */
  busy = false;
  tilt: Tilt = 'unavailable';

  private readonly pointer = { x: 0, y: 0, at: -Infinity };
  private readonly finger = { x: 0, y: 0, at: -Infinity, down: false };
  /** Degrees, in screen axes: across (right edge down) and along (top edge towards the viewer). */
  private readonly tipped = { x: 0, y: 0 };
  private readonly level = { x: 0, y: 0, known: false };
  /** 0..1: how much of the lamp's place is the finger's rather than the view's. */
  private carry = 0;

  constructor(private readonly changed: (source: Source, tilt: Tilt) => void = () => {}) {
    window.addEventListener('pointermove', this.onPointer, { passive: true });
    if (this.handheld) {
      for (const type of ['touchstart', 'touchmove'] as const) window.addEventListener(type, this.onTouch, { passive: true });
      for (const type of ['touchend', 'touchcancel'] as const) window.addEventListener(type, this.onRelease, { passive: true });
      if (typeof DeviceOrientationEvent !== 'undefined') {
        if (typeof permission() === 'function') this.tilt = 'ask';
        else window.addEventListener('deviceorientation', this.onTilt);
      }
    }
    this.changed(this.source, this.tilt);
  }

  get source(): Source {
    if (!this.handheld) return 'pointer';
    return this.tilt === 'on' ? 'tilt' : 'touch';
  }

  /** Ask for the motion sensors. Has to be called from a tap: that is the browser's rule, not ours. */
  async allowTilt(): Promise<Tilt> {
    if (this.tilt !== 'ask') return this.tilt;
    try {
      const answer = await (DeviceOrientationEvent as unknown as { requestPermission(): Promise<string> }).requestPermission();
      if (answer === 'granted') window.addEventListener('deviceorientation', this.onTilt);
      else this.setTilt('refused');
    } catch {
      this.setTilt('refused');
    }
    return this.tilt;
  }

  /** Once per frame. */
  update(now: number, dt: number): void {
    const goal = { x: 0, y: 0 };
    let hold = 0;
    if (!this.handheld) {
      // A mouse leans the view and carries the lamp to the same place.
      goal.x = this.pointer.x;
      goal.y = this.pointer.y;
      hold = now - this.pointer.at < POINTER_LINGER ? 1 : 0;
      this.busy = hold === 1;
    } else if (this.tilt === 'on') {
      // Whatever way the phone is held becomes level after a while; only tipping it steers.
      const settle = 1 - Math.exp(-dt / TILT_SETTLE);
      this.level.x += (this.tipped.x - this.level.x) * settle;
      this.level.y += (this.tipped.y - this.level.y) * settle;
      goal.x = clamp((this.tipped.x - this.level.x) / TILT_RANGE);
      goal.y = clamp((this.level.y - this.tipped.y) / TILT_RANGE);
      // Held level, the lamp keeps its own sweep; the further the phone is tipped, the more it follows.
      hold = Math.min(1, Math.hypot(goal.x, goal.y) * 1.6);
      this.busy = Math.hypot(goal.x - this.view.x, goal.y - this.view.y) > 0.02;
    } else {
      const t = now / 1000;
      goal.x = Math.sin(t * 0.37) * 0.6;
      goal.y = Math.sin(t * 0.29 + 1.3) * 0.45;
      this.busy = false;
    }
    const ease = 1 - Math.exp(-dt * 4);
    this.view.x += (goal.x - this.view.x) * ease;
    this.view.y += (goal.y - this.view.y) * ease;

    // The lamp goes where the view leans, unless a finger is on the glass: then it goes there.
    const fingering = this.finger.down || now - this.finger.at < FINGER_LINGER;
    this.carry += ((fingering ? 1 : 0) - this.carry) * ease;
    this.lamp.x = this.view.x + (this.finger.x - this.view.x) * this.carry;
    this.lamp.y = this.view.y + (this.finger.y - this.view.y) * this.carry;
    this.lamp.hold += ((fingering ? 1 : hold) - this.lamp.hold) * (1 - Math.exp(-dt * 3));
    if (this.finger.down) this.busy = true;
  }

  dispose(): void {
    window.removeEventListener('pointermove', this.onPointer);
    for (const type of ['touchstart', 'touchmove'] as const) window.removeEventListener(type, this.onTouch);
    for (const type of ['touchend', 'touchcancel'] as const) window.removeEventListener(type, this.onRelease);
    window.removeEventListener('deviceorientation', this.onTilt);
  }

  private setTilt(tilt: Tilt): void {
    if (tilt === this.tilt) return;
    this.tilt = tilt;
    this.changed(this.source, tilt);
  }

  private readonly onPointer = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') return; // fingers are read from touch events, which survive a scroll
    this.pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.pointer.y = 1 - (event.clientY / window.innerHeight) * 2;
    this.pointer.at = performance.now();
  };

  private readonly onTouch = (event: TouchEvent): void => {
    const touch = event.touches[0];
    if (!touch) return;
    this.finger.x = (touch.clientX / window.innerWidth) * 2 - 1;
    this.finger.y = 1 - (touch.clientY / window.innerHeight) * 2;
    this.finger.down = true;
  };

  private readonly onRelease = (event: TouchEvent): void => {
    if (event.touches.length > 0) return;
    this.finger.down = false;
    this.finger.at = performance.now();
  };

  private readonly onTilt = (event: DeviceOrientationEvent): void => {
    // A desktop browser fires this once with nothing in it.
    if (event.beta === null || event.gamma === null) return;
    // beta and gamma are in the device's own axes; turn them into the screen's as it is rotated now.
    const turned = ((screen.orientation?.angle ?? 0) * Math.PI) / 180;
    this.tipped.x = event.gamma * Math.cos(turned) + event.beta * Math.sin(turned);
    this.tipped.y = event.beta * Math.cos(turned) - event.gamma * Math.sin(turned);
    if (!this.level.known) {
      this.level.x = this.tipped.x;
      this.level.y = this.tipped.y;
      this.level.known = true;
    }
    this.setTilt('on');
  };
}

const clamp = (x: number): number => Math.min(1, Math.max(-1, x));
