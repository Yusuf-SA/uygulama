import * as THREE from 'three';

const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
const q = new THREE.Quaternion();

// Parmak/fare/klavye ile her yöne döndürme. Işık sabit kalır, elde çevirir gibi model döner.
export class Dondurucu {
  constructor(tuval, ilkDokunus) {
    this.donus = new THREE.Quaternion();
    this.ev = new THREE.Quaternion();
    this.yakin = this.hedefYakin = 1;
    this.hizX = this.hizY = 0;
    this.kendi = true;
    this.bekle = 0;
    this.donuyorEve = false;
    this.kilitli = false; // oyunlarda döndürme kapalı
    this.parmak = new Map();
    const p = this.parmak;

    const basla = () => { this.donuyorEve = false; this.bekle = 2.5; ilkDokunus(); };
    tuval.addEventListener('pointerdown', e => {
      if (this.kilitli) return;
      tuval.setPointerCapture(e.pointerId);
      p.set(e.pointerId, { x: e.clientX, y: e.clientY });
      this.hizX = this.hizY = 0;
      basla();
    });
    tuval.addEventListener('pointermove', e => {
      const eski = p.get(e.pointerId);
      if (!eski) return;
      const yeni = { x: e.clientX, y: e.clientY };
      if (p.size === 1) {
        const k = 5.2 / Math.min(tuval.clientWidth, tuval.clientHeight, 700);
        const dx = (yeni.x - eski.x) * k, dy = (yeni.y - eski.y) * k;
        this.cevir(dy, dx);
        const dt = Math.max((e.timeStamp - (this.son || 0)) / 1000, 0.008);
        this.hizX = THREE.MathUtils.lerp(this.hizX, dy / dt, 0.35);
        this.hizY = THREE.MathUtils.lerp(this.hizY, dx / dt, 0.35);
      } else if (p.size === 2) {
        const oteki = [...p].find(([id]) => id !== e.pointerId)[1];
        const a = [eski.x - oteki.x, eski.y - oteki.y], b = [yeni.x - oteki.x, yeni.y - oteki.y];
        const ua = Math.hypot(...a), ub = Math.hypot(...b);
        if (ua > 10 && ub > 10) {
          this.yaklas(ub / ua);
          let aci = Math.atan2(b[1], b[0]) - Math.atan2(a[1], a[0]);
          aci = Math.atan2(Math.sin(aci), Math.cos(aci));
          this.donus.premultiply(q.setFromAxisAngle(Z, -aci));
        }
        this.hizX = this.hizY = 0;
      }
      this.son = e.timeStamp;
      p.set(e.pointerId, yeni);
      this.kirli = true;
    });
    const birak = e => {
      if (!p.delete(e.pointerId)) return;
      if (e.timeStamp - (this.son || 0) > 80) this.hizX = this.hizY = 0; // durup bıraktı: savurma yok
      this.bekle = 2.5;
    };
    tuval.addEventListener('pointerup', birak);
    tuval.addEventListener('pointercancel', birak);
    tuval.addEventListener('wheel', e => {
      e.preventDefault();
      if (this.kilitli) return;
      basla();
      this.yaklas(Math.exp(-e.deltaY * 0.0015));
    }, { passive: false });
    tuval.addEventListener('keydown', e => {
      const a = 0.16, is = {
        ArrowLeft: () => this.cevir(0, -a), ArrowRight: () => this.cevir(0, a),
        ArrowUp: () => this.cevir(-a, 0), ArrowDown: () => this.cevir(a, 0),
        '+': () => this.yaklas(1.15), '=': () => this.yaklas(1.15), '-': () => this.yaklas(1 / 1.15),
      }[e.key];
      if (is && !this.kilitli) { e.preventDefault(); basla(); is(); }
    });
  }

  cevir(rx, ry) {
    this.donus.premultiply(q.setFromAxisAngle(X, rx)).premultiply(q.setFromAxisAngle(Y, ry)).normalize();
    this.kirli = true;
  }
  yaklas(k) {
    this.hedefYakin = THREE.MathUtils.clamp(this.hedefYakin * k, 0.6, 3.2);
    this.kirli = true;
  }
  durusVer([x, y, z]) {
    this.ev.setFromEuler(new THREE.Euler(x, y, z, 'ZXY'));
    this.donus.copy(this.ev);
    this.yakin = this.hedefYakin = 1;
    this.hizX = this.hizY = 0;
    this.kirli = true;
  }
  evEDon() { this.donuyorEve = true; this.hedefYakin = 1; this.hizX = this.hizY = 0; this.bekle = 1.2; }

  // Görüntü değiştiyse true
  guncelle(sn) {
    let degisti = this.kirli;
    this.kirli = false;
    if (Math.abs(this.hedefYakin - this.yakin) > 1e-4) {
      this.yakin = THREE.MathUtils.damp(this.yakin, this.hedefYakin, 12, sn);
      degisti = true;
    }
    if (this.donuyorEve) {
      this.donus.slerp(this.ev, 1 - Math.exp(-7 * sn));
      if (this.donus.angleTo(this.ev) < 0.004) this.donuyorEve = false;
      return true;
    }
    if (this.parmak.size || this.kilitli) return degisti;
    if (Math.abs(this.hizX) + Math.abs(this.hizY) > 0.02) {
      this.cevir(this.hizX * sn, this.hizY * sn);
      const s = Math.exp(-2.6 * sn);
      this.hizX *= s; this.hizY *= s;
      degisti = true;
    }
    this.bekle -= sn;
    if (this.kendi && this.bekle < 0) {
      // Kendi ekseninde, yumuşak kalkışla
      this.donus.multiply(q.setFromAxisAngle(Y, 0.42 * Math.min(1, -this.bekle) * sn)).normalize();
      degisti = true;
    }
    return degisti;
  }
}
