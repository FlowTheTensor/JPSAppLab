(() => {
  // ../../../tmp/claude-0/-home-user/951d0b4a-c137-5334-b3a3-a200e0069766/scratchpad/zwilling/lib/three.module.min.js
  /**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   */
  var t = "170";
  var e = { LEFT: 0, MIDDLE: 1, RIGHT: 2, ROTATE: 0, DOLLY: 1, PAN: 2 };
  var n = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 };
  var u = 0;
  var d = 1;
  var p = 2;
  var g = 2;
  var y = 100;
  var M = 101;
  var S = 102;
  var w = 200;
  var E = 201;
  var A = 202;
  var R = 203;
  var C = 204;
  var I = 205;
  var P = 206;
  var L = 207;
  var U = 208;
  var D = 209;
  var N = 210;
  var O = 211;
  var F = 212;
  var B = 213;
  var z = 214;
  var k = 0;
  var V = 1;
  var H = 2;
  var G = 3;
  var W = 4;
  var X = 5;
  var j = 6;
  var q = 7;
  var ot = 300;
  var lt = 301;
  var ct = 302;
  var ht = 303;
  var ut = 304;
  var dt = 306;
  var pt = 1e3;
  var mt = 1001;
  var ft = 1002;
  var gt = 1003;
  var vt = 1004;
  var xt = 1005;
  var Mt = 1006;
  var St = 1007;
  var Tt = 1008;
  var Et = 1009;
  var At = 1010;
  var Rt = 1011;
  var Ct = 1012;
  var It = 1013;
  var Pt = 1014;
  var Lt = 1015;
  var Ut = 1016;
  var Dt = 1017;
  var Nt = 1018;
  var Ot = 1020;
  var Ft = 35902;
  var Bt = 1021;
  var zt = 1022;
  var kt = 1023;
  var Vt = 1024;
  var Ht = 1025;
  var Gt = 1026;
  var Wt = 1027;
  var Xt = 1028;
  var jt = 1029;
  var qt = 1030;
  var Yt = 1031;
  var Jt = 1033;
  var Kt = 33776;
  var $t = 33777;
  var Qt = 33778;
  var te = 33779;
  var ee = 35840;
  var ne = 35841;
  var ie = 35842;
  var re = 35843;
  var se = 36196;
  var ae = 37492;
  var oe = 37496;
  var le = 37808;
  var ce = 37809;
  var he = 37810;
  var ue = 37811;
  var de = 37812;
  var pe = 37813;
  var me = 37814;
  var fe = 37815;
  var ge = 37816;
  var ve = 37817;
  var _e = 37818;
  var xe = 37819;
  var ye = 37820;
  var Me = 37821;
  var Se = 36492;
  var be = 36494;
  var Te = 36495;
  var we = 36283;
  var Ee = 36284;
  var Ae = 36285;
  var Re = 36286;
  var Le = 2300;
  var Ue = 2301;
  var De = 2302;
  var Ne = 2400;
  var Oe = 2401;
  var Fe = 2402;
  var Ze = "";
  var Je = "srgb";
  var Ke = "srgb-linear";
  var $e = "linear";
  var Qe = "srgb";
  var en = 7680;
  var vn = 512;
  var _n = 513;
  var xn = 514;
  var yn = 515;
  var Mn = 516;
  var Sn = 517;
  var bn = 518;
  var Tn = 519;
  var wn = 35044;
  var Nn = "300 es";
  var On = 2e3;
  var Fn = 2001;
  var Bn = class {
    addEventListener(t2, e2) {
      void 0 === this._listeners && (this._listeners = {});
      const n2 = this._listeners;
      void 0 === n2[t2] && (n2[t2] = []), -1 === n2[t2].indexOf(e2) && n2[t2].push(e2);
    }
    hasEventListener(t2, e2) {
      if (void 0 === this._listeners) return false;
      const n2 = this._listeners;
      return void 0 !== n2[t2] && -1 !== n2[t2].indexOf(e2);
    }
    removeEventListener(t2, e2) {
      if (void 0 === this._listeners) return;
      const n2 = this._listeners[t2];
      if (void 0 !== n2) {
        const t3 = n2.indexOf(e2);
        -1 !== t3 && n2.splice(t3, 1);
      }
    }
    dispatchEvent(t2) {
      if (void 0 === this._listeners) return;
      const e2 = this._listeners[t2.type];
      if (void 0 !== e2) {
        t2.target = this;
        const n2 = e2.slice(0);
        for (let e3 = 0, i = n2.length; e3 < i; e3++) n2[e3].call(this, t2);
        t2.target = null;
      }
    }
  };
  var zn = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
  var kn = 1234567;
  var Vn = Math.PI / 180;
  var Hn = 180 / Math.PI;
  function Gn() {
    const t2 = 4294967295 * Math.random() | 0, e2 = 4294967295 * Math.random() | 0, n2 = 4294967295 * Math.random() | 0, i = 4294967295 * Math.random() | 0;
    return (zn[255 & t2] + zn[t2 >> 8 & 255] + zn[t2 >> 16 & 255] + zn[t2 >> 24 & 255] + "-" + zn[255 & e2] + zn[e2 >> 8 & 255] + "-" + zn[e2 >> 16 & 15 | 64] + zn[e2 >> 24 & 255] + "-" + zn[63 & n2 | 128] + zn[n2 >> 8 & 255] + "-" + zn[n2 >> 16 & 255] + zn[n2 >> 24 & 255] + zn[255 & i] + zn[i >> 8 & 255] + zn[i >> 16 & 255] + zn[i >> 24 & 255]).toLowerCase();
  }
  function Wn(t2, e2, n2) {
    return Math.max(e2, Math.min(n2, t2));
  }
  function Xn(t2, e2) {
    return (t2 % e2 + e2) % e2;
  }
  function jn(t2, e2, n2) {
    return (1 - n2) * t2 + n2 * e2;
  }
  function qn(t2, e2) {
    switch (e2.constructor) {
      case Float32Array:
        return t2;
      case Uint32Array:
        return t2 / 4294967295;
      case Uint16Array:
        return t2 / 65535;
      case Uint8Array:
        return t2 / 255;
      case Int32Array:
        return Math.max(t2 / 2147483647, -1);
      case Int16Array:
        return Math.max(t2 / 32767, -1);
      case Int8Array:
        return Math.max(t2 / 127, -1);
      default:
        throw new Error("Invalid component type.");
    }
  }
  function Yn(t2, e2) {
    switch (e2.constructor) {
      case Float32Array:
        return t2;
      case Uint32Array:
        return Math.round(4294967295 * t2);
      case Uint16Array:
        return Math.round(65535 * t2);
      case Uint8Array:
        return Math.round(255 * t2);
      case Int32Array:
        return Math.round(2147483647 * t2);
      case Int16Array:
        return Math.round(32767 * t2);
      case Int8Array:
        return Math.round(127 * t2);
      default:
        throw new Error("Invalid component type.");
    }
  }
  var Zn = { DEG2RAD: Vn, RAD2DEG: Hn, generateUUID: Gn, clamp: Wn, euclideanModulo: Xn, mapLinear: function(t2, e2, n2, i, r) {
    return i + (t2 - e2) * (r - i) / (n2 - e2);
  }, inverseLerp: function(t2, e2, n2) {
    return t2 !== e2 ? (n2 - t2) / (e2 - t2) : 0;
  }, lerp: jn, damp: function(t2, e2, n2, i) {
    return jn(t2, e2, 1 - Math.exp(-n2 * i));
  }, pingpong: function(t2, e2 = 1) {
    return e2 - Math.abs(Xn(t2, 2 * e2) - e2);
  }, smoothstep: function(t2, e2, n2) {
    return t2 <= e2 ? 0 : t2 >= n2 ? 1 : (t2 = (t2 - e2) / (n2 - e2)) * t2 * (3 - 2 * t2);
  }, smootherstep: function(t2, e2, n2) {
    return t2 <= e2 ? 0 : t2 >= n2 ? 1 : (t2 = (t2 - e2) / (n2 - e2)) * t2 * t2 * (t2 * (6 * t2 - 15) + 10);
  }, randInt: function(t2, e2) {
    return t2 + Math.floor(Math.random() * (e2 - t2 + 1));
  }, randFloat: function(t2, e2) {
    return t2 + Math.random() * (e2 - t2);
  }, randFloatSpread: function(t2) {
    return t2 * (0.5 - Math.random());
  }, seededRandom: function(t2) {
    void 0 !== t2 && (kn = t2);
    let e2 = kn += 1831565813;
    return e2 = Math.imul(e2 ^ e2 >>> 15, 1 | e2), e2 ^= e2 + Math.imul(e2 ^ e2 >>> 7, 61 | e2), ((e2 ^ e2 >>> 14) >>> 0) / 4294967296;
  }, degToRad: function(t2) {
    return t2 * Vn;
  }, radToDeg: function(t2) {
    return t2 * Hn;
  }, isPowerOfTwo: function(t2) {
    return !(t2 & t2 - 1) && 0 !== t2;
  }, ceilPowerOfTwo: function(t2) {
    return Math.pow(2, Math.ceil(Math.log(t2) / Math.LN2));
  }, floorPowerOfTwo: function(t2) {
    return Math.pow(2, Math.floor(Math.log(t2) / Math.LN2));
  }, setQuaternionFromProperEuler: function(t2, e2, n2, i, r) {
    const s = Math.cos, a = Math.sin, o = s(n2 / 2), l = a(n2 / 2), c = s((e2 + i) / 2), h = a((e2 + i) / 2), u2 = s((e2 - i) / 2), d2 = a((e2 - i) / 2), p2 = s((i - e2) / 2), m = a((i - e2) / 2);
    switch (r) {
      case "XYX":
        t2.set(o * h, l * u2, l * d2, o * c);
        break;
      case "YZY":
        t2.set(l * d2, o * h, l * u2, o * c);
        break;
      case "ZXZ":
        t2.set(l * u2, l * d2, o * h, o * c);
        break;
      case "XZX":
        t2.set(o * h, l * m, l * p2, o * c);
        break;
      case "YXY":
        t2.set(l * p2, o * h, l * m, o * c);
        break;
      case "ZYZ":
        t2.set(l * m, l * p2, o * h, o * c);
        break;
      default:
        console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + r);
    }
  }, normalize: Yn, denormalize: qn };
  var Jn = class _Jn {
    constructor(t2 = 0, e2 = 0) {
      _Jn.prototype.isVector2 = true, this.x = t2, this.y = e2;
    }
    get width() {
      return this.x;
    }
    set width(t2) {
      this.x = t2;
    }
    get height() {
      return this.y;
    }
    set height(t2) {
      this.y = t2;
    }
    set(t2, e2) {
      return this.x = t2, this.y = e2, this;
    }
    setScalar(t2) {
      return this.x = t2, this.y = t2, this;
    }
    setX(t2) {
      return this.x = t2, this;
    }
    setY(t2) {
      return this.y = t2, this;
    }
    setComponent(t2, e2) {
      switch (t2) {
        case 0:
          this.x = e2;
          break;
        case 1:
          this.y = e2;
          break;
        default:
          throw new Error("index is out of range: " + t2);
      }
      return this;
    }
    getComponent(t2) {
      switch (t2) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        default:
          throw new Error("index is out of range: " + t2);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y);
    }
    copy(t2) {
      return this.x = t2.x, this.y = t2.y, this;
    }
    add(t2) {
      return this.x += t2.x, this.y += t2.y, this;
    }
    addScalar(t2) {
      return this.x += t2, this.y += t2, this;
    }
    addVectors(t2, e2) {
      return this.x = t2.x + e2.x, this.y = t2.y + e2.y, this;
    }
    addScaledVector(t2, e2) {
      return this.x += t2.x * e2, this.y += t2.y * e2, this;
    }
    sub(t2) {
      return this.x -= t2.x, this.y -= t2.y, this;
    }
    subScalar(t2) {
      return this.x -= t2, this.y -= t2, this;
    }
    subVectors(t2, e2) {
      return this.x = t2.x - e2.x, this.y = t2.y - e2.y, this;
    }
    multiply(t2) {
      return this.x *= t2.x, this.y *= t2.y, this;
    }
    multiplyScalar(t2) {
      return this.x *= t2, this.y *= t2, this;
    }
    divide(t2) {
      return this.x /= t2.x, this.y /= t2.y, this;
    }
    divideScalar(t2) {
      return this.multiplyScalar(1 / t2);
    }
    applyMatrix3(t2) {
      const e2 = this.x, n2 = this.y, i = t2.elements;
      return this.x = i[0] * e2 + i[3] * n2 + i[6], this.y = i[1] * e2 + i[4] * n2 + i[7], this;
    }
    min(t2) {
      return this.x = Math.min(this.x, t2.x), this.y = Math.min(this.y, t2.y), this;
    }
    max(t2) {
      return this.x = Math.max(this.x, t2.x), this.y = Math.max(this.y, t2.y), this;
    }
    clamp(t2, e2) {
      return this.x = Math.max(t2.x, Math.min(e2.x, this.x)), this.y = Math.max(t2.y, Math.min(e2.y, this.y)), this;
    }
    clampScalar(t2, e2) {
      return this.x = Math.max(t2, Math.min(e2, this.x)), this.y = Math.max(t2, Math.min(e2, this.y)), this;
    }
    clampLength(t2, e2) {
      const n2 = this.length();
      return this.divideScalar(n2 || 1).multiplyScalar(Math.max(t2, Math.min(e2, n2)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this;
    }
    dot(t2) {
      return this.x * t2.x + this.y * t2.y;
    }
    cross(t2) {
      return this.x * t2.y - this.y * t2.x;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    angle() {
      return Math.atan2(-this.y, -this.x) + Math.PI;
    }
    angleTo(t2) {
      const e2 = Math.sqrt(this.lengthSq() * t2.lengthSq());
      if (0 === e2) return Math.PI / 2;
      const n2 = this.dot(t2) / e2;
      return Math.acos(Wn(n2, -1, 1));
    }
    distanceTo(t2) {
      return Math.sqrt(this.distanceToSquared(t2));
    }
    distanceToSquared(t2) {
      const e2 = this.x - t2.x, n2 = this.y - t2.y;
      return e2 * e2 + n2 * n2;
    }
    manhattanDistanceTo(t2) {
      return Math.abs(this.x - t2.x) + Math.abs(this.y - t2.y);
    }
    setLength(t2) {
      return this.normalize().multiplyScalar(t2);
    }
    lerp(t2, e2) {
      return this.x += (t2.x - this.x) * e2, this.y += (t2.y - this.y) * e2, this;
    }
    lerpVectors(t2, e2, n2) {
      return this.x = t2.x + (e2.x - t2.x) * n2, this.y = t2.y + (e2.y - t2.y) * n2, this;
    }
    equals(t2) {
      return t2.x === this.x && t2.y === this.y;
    }
    fromArray(t2, e2 = 0) {
      return this.x = t2[e2], this.y = t2[e2 + 1], this;
    }
    toArray(t2 = [], e2 = 0) {
      return t2[e2] = this.x, t2[e2 + 1] = this.y, t2;
    }
    fromBufferAttribute(t2, e2) {
      return this.x = t2.getX(e2), this.y = t2.getY(e2), this;
    }
    rotateAround(t2, e2) {
      const n2 = Math.cos(e2), i = Math.sin(e2), r = this.x - t2.x, s = this.y - t2.y;
      return this.x = r * n2 - s * i + t2.x, this.y = r * i + s * n2 + t2.y, this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y;
    }
  };
  var Kn = class _Kn {
    constructor(t2, e2, n2, i, r, s, a, o, l) {
      _Kn.prototype.isMatrix3 = true, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], void 0 !== t2 && this.set(t2, e2, n2, i, r, s, a, o, l);
    }
    set(t2, e2, n2, i, r, s, a, o, l) {
      const c = this.elements;
      return c[0] = t2, c[1] = i, c[2] = a, c[3] = e2, c[4] = r, c[5] = o, c[6] = n2, c[7] = s, c[8] = l, this;
    }
    identity() {
      return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
    }
    copy(t2) {
      const e2 = this.elements, n2 = t2.elements;
      return e2[0] = n2[0], e2[1] = n2[1], e2[2] = n2[2], e2[3] = n2[3], e2[4] = n2[4], e2[5] = n2[5], e2[6] = n2[6], e2[7] = n2[7], e2[8] = n2[8], this;
    }
    extractBasis(t2, e2, n2) {
      return t2.setFromMatrix3Column(this, 0), e2.setFromMatrix3Column(this, 1), n2.setFromMatrix3Column(this, 2), this;
    }
    setFromMatrix4(t2) {
      const e2 = t2.elements;
      return this.set(e2[0], e2[4], e2[8], e2[1], e2[5], e2[9], e2[2], e2[6], e2[10]), this;
    }
    multiply(t2) {
      return this.multiplyMatrices(this, t2);
    }
    premultiply(t2) {
      return this.multiplyMatrices(t2, this);
    }
    multiplyMatrices(t2, e2) {
      const n2 = t2.elements, i = e2.elements, r = this.elements, s = n2[0], a = n2[3], o = n2[6], l = n2[1], c = n2[4], h = n2[7], u2 = n2[2], d2 = n2[5], p2 = n2[8], m = i[0], f = i[3], g2 = i[6], v = i[1], _ = i[4], x = i[7], y2 = i[2], M3 = i[5], S3 = i[8];
      return r[0] = s * m + a * v + o * y2, r[3] = s * f + a * _ + o * M3, r[6] = s * g2 + a * x + o * S3, r[1] = l * m + c * v + h * y2, r[4] = l * f + c * _ + h * M3, r[7] = l * g2 + c * x + h * S3, r[2] = u2 * m + d2 * v + p2 * y2, r[5] = u2 * f + d2 * _ + p2 * M3, r[8] = u2 * g2 + d2 * x + p2 * S3, this;
    }
    multiplyScalar(t2) {
      const e2 = this.elements;
      return e2[0] *= t2, e2[3] *= t2, e2[6] *= t2, e2[1] *= t2, e2[4] *= t2, e2[7] *= t2, e2[2] *= t2, e2[5] *= t2, e2[8] *= t2, this;
    }
    determinant() {
      const t2 = this.elements, e2 = t2[0], n2 = t2[1], i = t2[2], r = t2[3], s = t2[4], a = t2[5], o = t2[6], l = t2[7], c = t2[8];
      return e2 * s * c - e2 * a * l - n2 * r * c + n2 * a * o + i * r * l - i * s * o;
    }
    invert() {
      const t2 = this.elements, e2 = t2[0], n2 = t2[1], i = t2[2], r = t2[3], s = t2[4], a = t2[5], o = t2[6], l = t2[7], c = t2[8], h = c * s - a * l, u2 = a * o - c * r, d2 = l * r - s * o, p2 = e2 * h + n2 * u2 + i * d2;
      if (0 === p2) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      const m = 1 / p2;
      return t2[0] = h * m, t2[1] = (i * l - c * n2) * m, t2[2] = (a * n2 - i * s) * m, t2[3] = u2 * m, t2[4] = (c * e2 - i * o) * m, t2[5] = (i * r - a * e2) * m, t2[6] = d2 * m, t2[7] = (n2 * o - l * e2) * m, t2[8] = (s * e2 - n2 * r) * m, this;
    }
    transpose() {
      let t2;
      const e2 = this.elements;
      return t2 = e2[1], e2[1] = e2[3], e2[3] = t2, t2 = e2[2], e2[2] = e2[6], e2[6] = t2, t2 = e2[5], e2[5] = e2[7], e2[7] = t2, this;
    }
    getNormalMatrix(t2) {
      return this.setFromMatrix4(t2).invert().transpose();
    }
    transposeIntoArray(t2) {
      const e2 = this.elements;
      return t2[0] = e2[0], t2[1] = e2[3], t2[2] = e2[6], t2[3] = e2[1], t2[4] = e2[4], t2[5] = e2[7], t2[6] = e2[2], t2[7] = e2[5], t2[8] = e2[8], this;
    }
    setUvTransform(t2, e2, n2, i, r, s, a) {
      const o = Math.cos(r), l = Math.sin(r);
      return this.set(n2 * o, n2 * l, -n2 * (o * s + l * a) + s + t2, -i * l, i * o, -i * (-l * s + o * a) + a + e2, 0, 0, 1), this;
    }
    scale(t2, e2) {
      return this.premultiply($n.makeScale(t2, e2)), this;
    }
    rotate(t2) {
      return this.premultiply($n.makeRotation(-t2)), this;
    }
    translate(t2, e2) {
      return this.premultiply($n.makeTranslation(t2, e2)), this;
    }
    makeTranslation(t2, e2) {
      return t2.isVector2 ? this.set(1, 0, t2.x, 0, 1, t2.y, 0, 0, 1) : this.set(1, 0, t2, 0, 1, e2, 0, 0, 1), this;
    }
    makeRotation(t2) {
      const e2 = Math.cos(t2), n2 = Math.sin(t2);
      return this.set(e2, -n2, 0, n2, e2, 0, 0, 0, 1), this;
    }
    makeScale(t2, e2) {
      return this.set(t2, 0, 0, 0, e2, 0, 0, 0, 1), this;
    }
    equals(t2) {
      const e2 = this.elements, n2 = t2.elements;
      for (let t3 = 0; t3 < 9; t3++) if (e2[t3] !== n2[t3]) return false;
      return true;
    }
    fromArray(t2, e2 = 0) {
      for (let n2 = 0; n2 < 9; n2++) this.elements[n2] = t2[n2 + e2];
      return this;
    }
    toArray(t2 = [], e2 = 0) {
      const n2 = this.elements;
      return t2[e2] = n2[0], t2[e2 + 1] = n2[1], t2[e2 + 2] = n2[2], t2[e2 + 3] = n2[3], t2[e2 + 4] = n2[4], t2[e2 + 5] = n2[5], t2[e2 + 6] = n2[6], t2[e2 + 7] = n2[7], t2[e2 + 8] = n2[8], t2;
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  };
  var $n = new Kn();
  function Qn(t2) {
    for (let e2 = t2.length - 1; e2 >= 0; --e2) if (t2[e2] >= 65535) return true;
    return false;
  }
  function ni(t2) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", t2);
  }
  function ii() {
    const t2 = ni("canvas");
    return t2.style.display = "block", t2;
  }
  var ri = {};
  function si(t2) {
    t2 in ri || (ri[t2] = true, console.warn(t2));
  }
  var ai = { enabled: true, workingColorSpace: Ke, spaces: {}, convert: function(t2, e2, n2) {
    return false !== this.enabled && e2 !== n2 && e2 && n2 ? (this.spaces[e2].transfer === Qe && (t2.r = oi(t2.r), t2.g = oi(t2.g), t2.b = oi(t2.b)), this.spaces[e2].primaries !== this.spaces[n2].primaries && (t2.applyMatrix3(this.spaces[e2].toXYZ), t2.applyMatrix3(this.spaces[n2].fromXYZ)), this.spaces[n2].transfer === Qe && (t2.r = li(t2.r), t2.g = li(t2.g), t2.b = li(t2.b)), t2) : t2;
  }, fromWorkingColorSpace: function(t2, e2) {
    return this.convert(t2, this.workingColorSpace, e2);
  }, toWorkingColorSpace: function(t2, e2) {
    return this.convert(t2, e2, this.workingColorSpace);
  }, getPrimaries: function(t2) {
    return this.spaces[t2].primaries;
  }, getTransfer: function(t2) {
    return t2 === Ze ? $e : this.spaces[t2].transfer;
  }, getLuminanceCoefficients: function(t2, e2 = this.workingColorSpace) {
    return t2.fromArray(this.spaces[e2].luminanceCoefficients);
  }, define: function(t2) {
    Object.assign(this.spaces, t2);
  }, _getMatrix: function(t2, e2, n2) {
    return t2.copy(this.spaces[e2].toXYZ).multiply(this.spaces[n2].fromXYZ);
  }, _getDrawingBufferColorSpace: function(t2) {
    return this.spaces[t2].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(t2 = this.workingColorSpace) {
    return this.spaces[t2].workingColorSpaceConfig.unpackColorSpace;
  } };
  function oi(t2) {
    return t2 < 0.04045 ? 0.0773993808 * t2 : Math.pow(0.9478672986 * t2 + 0.0521327014, 2.4);
  }
  function li(t2) {
    return t2 < 31308e-7 ? 12.92 * t2 : 1.055 * Math.pow(t2, 0.41666) - 0.055;
  }
  var ci = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06];
  var hi = [0.2126, 0.7152, 0.0722];
  var ui = [0.3127, 0.329];
  var di = new Kn().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322);
  var pi = new Kn().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
  var mi;
  ai.define({ [Ke]: { primaries: ci, whitePoint: ui, transfer: $e, toXYZ: di, fromXYZ: pi, luminanceCoefficients: hi, workingColorSpaceConfig: { unpackColorSpace: Je }, outputColorSpaceConfig: { drawingBufferColorSpace: Je } }, [Je]: { primaries: ci, whitePoint: ui, transfer: Qe, toXYZ: di, fromXYZ: pi, luminanceCoefficients: hi, outputColorSpaceConfig: { drawingBufferColorSpace: Je } } });
  var fi = class {
    static getDataURL(t2) {
      if (/^data:/i.test(t2.src)) return t2.src;
      if ("undefined" == typeof HTMLCanvasElement) return t2.src;
      let e2;
      if (t2 instanceof HTMLCanvasElement) e2 = t2;
      else {
        void 0 === mi && (mi = ni("canvas")), mi.width = t2.width, mi.height = t2.height;
        const n2 = mi.getContext("2d");
        t2 instanceof ImageData ? n2.putImageData(t2, 0, 0) : n2.drawImage(t2, 0, 0, t2.width, t2.height), e2 = mi;
      }
      return e2.width > 2048 || e2.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t2), e2.toDataURL("image/jpeg", 0.6)) : e2.toDataURL("image/png");
    }
    static sRGBToLinear(t2) {
      if ("undefined" != typeof HTMLImageElement && t2 instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && t2 instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && t2 instanceof ImageBitmap) {
        const e2 = ni("canvas");
        e2.width = t2.width, e2.height = t2.height;
        const n2 = e2.getContext("2d");
        n2.drawImage(t2, 0, 0, t2.width, t2.height);
        const i = n2.getImageData(0, 0, t2.width, t2.height), r = i.data;
        for (let t3 = 0; t3 < r.length; t3++) r[t3] = 255 * oi(r[t3] / 255);
        return n2.putImageData(i, 0, 0), e2;
      }
      if (t2.data) {
        const e2 = t2.data.slice(0);
        for (let t3 = 0; t3 < e2.length; t3++) e2 instanceof Uint8Array || e2 instanceof Uint8ClampedArray ? e2[t3] = Math.floor(255 * oi(e2[t3] / 255)) : e2[t3] = oi(e2[t3]);
        return { data: e2, width: t2.width, height: t2.height };
      }
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t2;
    }
  };
  var gi = 0;
  var vi = class {
    constructor(t2 = null) {
      this.isSource = true, Object.defineProperty(this, "id", { value: gi++ }), this.uuid = Gn(), this.data = t2, this.dataReady = true, this.version = 0;
    }
    set needsUpdate(t2) {
      true === t2 && this.version++;
    }
    toJSON(t2) {
      const e2 = void 0 === t2 || "string" == typeof t2;
      if (!e2 && void 0 !== t2.images[this.uuid]) return t2.images[this.uuid];
      const n2 = { uuid: this.uuid, url: "" }, i = this.data;
      if (null !== i) {
        let t3;
        if (Array.isArray(i)) {
          t3 = [];
          for (let e3 = 0, n3 = i.length; e3 < n3; e3++) i[e3].isDataTexture ? t3.push(_i(i[e3].image)) : t3.push(_i(i[e3]));
        } else t3 = _i(i);
        n2.url = t3;
      }
      return e2 || (t2.images[this.uuid] = n2), n2;
    }
  };
  function _i(t2) {
    return "undefined" != typeof HTMLImageElement && t2 instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && t2 instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && t2 instanceof ImageBitmap ? fi.getDataURL(t2) : t2.data ? { data: Array.from(t2.data), width: t2.width, height: t2.height, type: t2.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
  }
  var xi = 0;
  var yi = class _yi extends Bn {
    constructor(t2 = _yi.DEFAULT_IMAGE, e2 = _yi.DEFAULT_MAPPING, n2 = 1001, i = 1001, r = 1006, s = 1008, a = 1023, o = 1009, l = _yi.DEFAULT_ANISOTROPY, c = "") {
      super(), this.isTexture = true, Object.defineProperty(this, "id", { value: xi++ }), this.uuid = Gn(), this.name = "", this.source = new vi(t2), this.mipmaps = [], this.mapping = e2, this.channel = 0, this.wrapS = n2, this.wrapT = i, this.magFilter = r, this.minFilter = s, this.anisotropy = l, this.format = a, this.internalFormat = null, this.type = o, this.offset = new Jn(0, 0), this.repeat = new Jn(1, 1), this.center = new Jn(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Kn(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = c, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = false, this.pmremVersion = 0;
    }
    get image() {
      return this.source.data;
    }
    set image(t2 = null) {
      this.source.data = t2;
    }
    updateMatrix() {
      this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t2) {
      return this.name = t2.name, this.source = t2.source, this.mipmaps = t2.mipmaps.slice(0), this.mapping = t2.mapping, this.channel = t2.channel, this.wrapS = t2.wrapS, this.wrapT = t2.wrapT, this.magFilter = t2.magFilter, this.minFilter = t2.minFilter, this.anisotropy = t2.anisotropy, this.format = t2.format, this.internalFormat = t2.internalFormat, this.type = t2.type, this.offset.copy(t2.offset), this.repeat.copy(t2.repeat), this.center.copy(t2.center), this.rotation = t2.rotation, this.matrixAutoUpdate = t2.matrixAutoUpdate, this.matrix.copy(t2.matrix), this.generateMipmaps = t2.generateMipmaps, this.premultiplyAlpha = t2.premultiplyAlpha, this.flipY = t2.flipY, this.unpackAlignment = t2.unpackAlignment, this.colorSpace = t2.colorSpace, this.userData = JSON.parse(JSON.stringify(t2.userData)), this.needsUpdate = true, this;
    }
    toJSON(t2) {
      const e2 = void 0 === t2 || "string" == typeof t2;
      if (!e2 && void 0 !== t2.textures[this.uuid]) return t2.textures[this.uuid];
      const n2 = { metadata: { version: 4.6, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(t2).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
      return Object.keys(this.userData).length > 0 && (n2.userData = this.userData), e2 || (t2.textures[this.uuid] = n2), n2;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    transformUv(t2) {
      if (this.mapping !== ot) return t2;
      if (t2.applyMatrix3(this.matrix), t2.x < 0 || t2.x > 1) switch (this.wrapS) {
        case pt:
          t2.x = t2.x - Math.floor(t2.x);
          break;
        case mt:
          t2.x = t2.x < 0 ? 0 : 1;
          break;
        case ft:
          1 === Math.abs(Math.floor(t2.x) % 2) ? t2.x = Math.ceil(t2.x) - t2.x : t2.x = t2.x - Math.floor(t2.x);
      }
      if (t2.y < 0 || t2.y > 1) switch (this.wrapT) {
        case pt:
          t2.y = t2.y - Math.floor(t2.y);
          break;
        case mt:
          t2.y = t2.y < 0 ? 0 : 1;
          break;
        case ft:
          1 === Math.abs(Math.floor(t2.y) % 2) ? t2.y = Math.ceil(t2.y) - t2.y : t2.y = t2.y - Math.floor(t2.y);
      }
      return this.flipY && (t2.y = 1 - t2.y), t2;
    }
    set needsUpdate(t2) {
      true === t2 && (this.version++, this.source.needsUpdate = true);
    }
    set needsPMREMUpdate(t2) {
      true === t2 && this.pmremVersion++;
    }
  };
  yi.DEFAULT_IMAGE = null, yi.DEFAULT_MAPPING = ot, yi.DEFAULT_ANISOTROPY = 1;
  var Mi = class _Mi {
    constructor(t2 = 0, e2 = 0, n2 = 0, i = 1) {
      _Mi.prototype.isVector4 = true, this.x = t2, this.y = e2, this.z = n2, this.w = i;
    }
    get width() {
      return this.z;
    }
    set width(t2) {
      this.z = t2;
    }
    get height() {
      return this.w;
    }
    set height(t2) {
      this.w = t2;
    }
    set(t2, e2, n2, i) {
      return this.x = t2, this.y = e2, this.z = n2, this.w = i, this;
    }
    setScalar(t2) {
      return this.x = t2, this.y = t2, this.z = t2, this.w = t2, this;
    }
    setX(t2) {
      return this.x = t2, this;
    }
    setY(t2) {
      return this.y = t2, this;
    }
    setZ(t2) {
      return this.z = t2, this;
    }
    setW(t2) {
      return this.w = t2, this;
    }
    setComponent(t2, e2) {
      switch (t2) {
        case 0:
          this.x = e2;
          break;
        case 1:
          this.y = e2;
          break;
        case 2:
          this.z = e2;
          break;
        case 3:
          this.w = e2;
          break;
        default:
          throw new Error("index is out of range: " + t2);
      }
      return this;
    }
    getComponent(t2) {
      switch (t2) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        case 3:
          return this.w;
        default:
          throw new Error("index is out of range: " + t2);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z, this.w);
    }
    copy(t2) {
      return this.x = t2.x, this.y = t2.y, this.z = t2.z, this.w = void 0 !== t2.w ? t2.w : 1, this;
    }
    add(t2) {
      return this.x += t2.x, this.y += t2.y, this.z += t2.z, this.w += t2.w, this;
    }
    addScalar(t2) {
      return this.x += t2, this.y += t2, this.z += t2, this.w += t2, this;
    }
    addVectors(t2, e2) {
      return this.x = t2.x + e2.x, this.y = t2.y + e2.y, this.z = t2.z + e2.z, this.w = t2.w + e2.w, this;
    }
    addScaledVector(t2, e2) {
      return this.x += t2.x * e2, this.y += t2.y * e2, this.z += t2.z * e2, this.w += t2.w * e2, this;
    }
    sub(t2) {
      return this.x -= t2.x, this.y -= t2.y, this.z -= t2.z, this.w -= t2.w, this;
    }
    subScalar(t2) {
      return this.x -= t2, this.y -= t2, this.z -= t2, this.w -= t2, this;
    }
    subVectors(t2, e2) {
      return this.x = t2.x - e2.x, this.y = t2.y - e2.y, this.z = t2.z - e2.z, this.w = t2.w - e2.w, this;
    }
    multiply(t2) {
      return this.x *= t2.x, this.y *= t2.y, this.z *= t2.z, this.w *= t2.w, this;
    }
    multiplyScalar(t2) {
      return this.x *= t2, this.y *= t2, this.z *= t2, this.w *= t2, this;
    }
    applyMatrix4(t2) {
      const e2 = this.x, n2 = this.y, i = this.z, r = this.w, s = t2.elements;
      return this.x = s[0] * e2 + s[4] * n2 + s[8] * i + s[12] * r, this.y = s[1] * e2 + s[5] * n2 + s[9] * i + s[13] * r, this.z = s[2] * e2 + s[6] * n2 + s[10] * i + s[14] * r, this.w = s[3] * e2 + s[7] * n2 + s[11] * i + s[15] * r, this;
    }
    divide(t2) {
      return this.x /= t2.x, this.y /= t2.y, this.z /= t2.z, this.w /= t2.w, this;
    }
    divideScalar(t2) {
      return this.multiplyScalar(1 / t2);
    }
    setAxisAngleFromQuaternion(t2) {
      this.w = 2 * Math.acos(t2.w);
      const e2 = Math.sqrt(1 - t2.w * t2.w);
      return e2 < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t2.x / e2, this.y = t2.y / e2, this.z = t2.z / e2), this;
    }
    setAxisAngleFromRotationMatrix(t2) {
      let e2, n2, i, r;
      const s = 0.01, a = 0.1, o = t2.elements, l = o[0], c = o[4], h = o[8], u2 = o[1], d2 = o[5], p2 = o[9], m = o[2], f = o[6], g2 = o[10];
      if (Math.abs(c - u2) < s && Math.abs(h - m) < s && Math.abs(p2 - f) < s) {
        if (Math.abs(c + u2) < a && Math.abs(h + m) < a && Math.abs(p2 + f) < a && Math.abs(l + d2 + g2 - 3) < a) return this.set(1, 0, 0, 0), this;
        e2 = Math.PI;
        const t3 = (l + 1) / 2, o2 = (d2 + 1) / 2, v2 = (g2 + 1) / 2, _ = (c + u2) / 4, x = (h + m) / 4, y2 = (p2 + f) / 4;
        return t3 > o2 && t3 > v2 ? t3 < s ? (n2 = 0, i = 0.707106781, r = 0.707106781) : (n2 = Math.sqrt(t3), i = _ / n2, r = x / n2) : o2 > v2 ? o2 < s ? (n2 = 0.707106781, i = 0, r = 0.707106781) : (i = Math.sqrt(o2), n2 = _ / i, r = y2 / i) : v2 < s ? (n2 = 0.707106781, i = 0.707106781, r = 0) : (r = Math.sqrt(v2), n2 = x / r, i = y2 / r), this.set(n2, i, r, e2), this;
      }
      let v = Math.sqrt((f - p2) * (f - p2) + (h - m) * (h - m) + (u2 - c) * (u2 - c));
      return Math.abs(v) < 1e-3 && (v = 1), this.x = (f - p2) / v, this.y = (h - m) / v, this.z = (u2 - c) / v, this.w = Math.acos((l + d2 + g2 - 1) / 2), this;
    }
    setFromMatrixPosition(t2) {
      const e2 = t2.elements;
      return this.x = e2[12], this.y = e2[13], this.z = e2[14], this.w = e2[15], this;
    }
    min(t2) {
      return this.x = Math.min(this.x, t2.x), this.y = Math.min(this.y, t2.y), this.z = Math.min(this.z, t2.z), this.w = Math.min(this.w, t2.w), this;
    }
    max(t2) {
      return this.x = Math.max(this.x, t2.x), this.y = Math.max(this.y, t2.y), this.z = Math.max(this.z, t2.z), this.w = Math.max(this.w, t2.w), this;
    }
    clamp(t2, e2) {
      return this.x = Math.max(t2.x, Math.min(e2.x, this.x)), this.y = Math.max(t2.y, Math.min(e2.y, this.y)), this.z = Math.max(t2.z, Math.min(e2.z, this.z)), this.w = Math.max(t2.w, Math.min(e2.w, this.w)), this;
    }
    clampScalar(t2, e2) {
      return this.x = Math.max(t2, Math.min(e2, this.x)), this.y = Math.max(t2, Math.min(e2, this.y)), this.z = Math.max(t2, Math.min(e2, this.z)), this.w = Math.max(t2, Math.min(e2, this.w)), this;
    }
    clampLength(t2, e2) {
      const n2 = this.length();
      return this.divideScalar(n2 || 1).multiplyScalar(Math.max(t2, Math.min(e2, n2)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
    }
    dot(t2) {
      return this.x * t2.x + this.y * t2.y + this.z * t2.z + this.w * t2.w;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(t2) {
      return this.normalize().multiplyScalar(t2);
    }
    lerp(t2, e2) {
      return this.x += (t2.x - this.x) * e2, this.y += (t2.y - this.y) * e2, this.z += (t2.z - this.z) * e2, this.w += (t2.w - this.w) * e2, this;
    }
    lerpVectors(t2, e2, n2) {
      return this.x = t2.x + (e2.x - t2.x) * n2, this.y = t2.y + (e2.y - t2.y) * n2, this.z = t2.z + (e2.z - t2.z) * n2, this.w = t2.w + (e2.w - t2.w) * n2, this;
    }
    equals(t2) {
      return t2.x === this.x && t2.y === this.y && t2.z === this.z && t2.w === this.w;
    }
    fromArray(t2, e2 = 0) {
      return this.x = t2[e2], this.y = t2[e2 + 1], this.z = t2[e2 + 2], this.w = t2[e2 + 3], this;
    }
    toArray(t2 = [], e2 = 0) {
      return t2[e2] = this.x, t2[e2 + 1] = this.y, t2[e2 + 2] = this.z, t2[e2 + 3] = this.w, t2;
    }
    fromBufferAttribute(t2, e2) {
      return this.x = t2.getX(e2), this.y = t2.getY(e2), this.z = t2.getZ(e2), this.w = t2.getW(e2), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z, yield this.w;
    }
  };
  var Si = class extends Bn {
    constructor(t2 = 1, e2 = 1, n2 = {}) {
      super(), this.isRenderTarget = true, this.width = t2, this.height = e2, this.depth = 1, this.scissor = new Mi(0, 0, t2, e2), this.scissorTest = false, this.viewport = new Mi(0, 0, t2, e2);
      const i = { width: t2, height: e2, depth: 1 };
      n2 = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: Mt, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true, resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1 }, n2);
      const r = new yi(i, n2.mapping, n2.wrapS, n2.wrapT, n2.magFilter, n2.minFilter, n2.format, n2.type, n2.anisotropy, n2.colorSpace);
      r.flipY = false, r.generateMipmaps = n2.generateMipmaps, r.internalFormat = n2.internalFormat, this.textures = [];
      const s = n2.count;
      for (let t3 = 0; t3 < s; t3++) this.textures[t3] = r.clone(), this.textures[t3].isRenderTargetTexture = true;
      this.depthBuffer = n2.depthBuffer, this.stencilBuffer = n2.stencilBuffer, this.resolveDepthBuffer = n2.resolveDepthBuffer, this.resolveStencilBuffer = n2.resolveStencilBuffer, this.depthTexture = n2.depthTexture, this.samples = n2.samples;
    }
    get texture() {
      return this.textures[0];
    }
    set texture(t2) {
      this.textures[0] = t2;
    }
    setSize(t2, e2, n2 = 1) {
      if (this.width !== t2 || this.height !== e2 || this.depth !== n2) {
        this.width = t2, this.height = e2, this.depth = n2;
        for (let i = 0, r = this.textures.length; i < r; i++) this.textures[i].image.width = t2, this.textures[i].image.height = e2, this.textures[i].image.depth = n2;
        this.dispose();
      }
      this.viewport.set(0, 0, t2, e2), this.scissor.set(0, 0, t2, e2);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t2) {
      this.width = t2.width, this.height = t2.height, this.depth = t2.depth, this.scissor.copy(t2.scissor), this.scissorTest = t2.scissorTest, this.viewport.copy(t2.viewport), this.textures.length = 0;
      for (let e3 = 0, n2 = t2.textures.length; e3 < n2; e3++) this.textures[e3] = t2.textures[e3].clone(), this.textures[e3].isRenderTargetTexture = true;
      const e2 = Object.assign({}, t2.texture.image);
      return this.texture.source = new vi(e2), this.depthBuffer = t2.depthBuffer, this.stencilBuffer = t2.stencilBuffer, this.resolveDepthBuffer = t2.resolveDepthBuffer, this.resolveStencilBuffer = t2.resolveStencilBuffer, null !== t2.depthTexture && (this.depthTexture = t2.depthTexture.clone()), this.samples = t2.samples, this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  };
  var bi = class extends Si {
    constructor(t2 = 1, e2 = 1, n2 = {}) {
      super(t2, e2, n2), this.isWebGLRenderTarget = true;
    }
  };
  var Ti = class extends yi {
    constructor(t2 = null, e2 = 1, n2 = 1, i = 1) {
      super(null), this.isDataArrayTexture = true, this.image = { data: t2, width: e2, height: n2, depth: i }, this.magFilter = gt, this.minFilter = gt, this.wrapR = mt, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
    }
    addLayerUpdate(t2) {
      this.layerUpdates.add(t2);
    }
    clearLayerUpdates() {
      this.layerUpdates.clear();
    }
  };
  var Ei = class extends yi {
    constructor(t2 = null, e2 = 1, n2 = 1, i = 1) {
      super(null), this.isData3DTexture = true, this.image = { data: t2, width: e2, height: n2, depth: i }, this.magFilter = gt, this.minFilter = gt, this.wrapR = mt, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
    }
  };
  var Ri = class {
    constructor(t2 = 0, e2 = 0, n2 = 0, i = 1) {
      this.isQuaternion = true, this._x = t2, this._y = e2, this._z = n2, this._w = i;
    }
    static slerpFlat(t2, e2, n2, i, r, s, a) {
      let o = n2[i + 0], l = n2[i + 1], c = n2[i + 2], h = n2[i + 3];
      const u2 = r[s + 0], d2 = r[s + 1], p2 = r[s + 2], m = r[s + 3];
      if (0 === a) return t2[e2 + 0] = o, t2[e2 + 1] = l, t2[e2 + 2] = c, void (t2[e2 + 3] = h);
      if (1 === a) return t2[e2 + 0] = u2, t2[e2 + 1] = d2, t2[e2 + 2] = p2, void (t2[e2 + 3] = m);
      if (h !== m || o !== u2 || l !== d2 || c !== p2) {
        let t3 = 1 - a;
        const e3 = o * u2 + l * d2 + c * p2 + h * m, n3 = e3 >= 0 ? 1 : -1, i2 = 1 - e3 * e3;
        if (i2 > Number.EPSILON) {
          const r3 = Math.sqrt(i2), s2 = Math.atan2(r3, e3 * n3);
          t3 = Math.sin(t3 * s2) / r3, a = Math.sin(a * s2) / r3;
        }
        const r2 = a * n3;
        if (o = o * t3 + u2 * r2, l = l * t3 + d2 * r2, c = c * t3 + p2 * r2, h = h * t3 + m * r2, t3 === 1 - a) {
          const t4 = 1 / Math.sqrt(o * o + l * l + c * c + h * h);
          o *= t4, l *= t4, c *= t4, h *= t4;
        }
      }
      t2[e2] = o, t2[e2 + 1] = l, t2[e2 + 2] = c, t2[e2 + 3] = h;
    }
    static multiplyQuaternionsFlat(t2, e2, n2, i, r, s) {
      const a = n2[i], o = n2[i + 1], l = n2[i + 2], c = n2[i + 3], h = r[s], u2 = r[s + 1], d2 = r[s + 2], p2 = r[s + 3];
      return t2[e2] = a * p2 + c * h + o * d2 - l * u2, t2[e2 + 1] = o * p2 + c * u2 + l * h - a * d2, t2[e2 + 2] = l * p2 + c * d2 + a * u2 - o * h, t2[e2 + 3] = c * p2 - a * h - o * u2 - l * d2, t2;
    }
    get x() {
      return this._x;
    }
    set x(t2) {
      this._x = t2, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(t2) {
      this._y = t2, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(t2) {
      this._z = t2, this._onChangeCallback();
    }
    get w() {
      return this._w;
    }
    set w(t2) {
      this._w = t2, this._onChangeCallback();
    }
    set(t2, e2, n2, i) {
      return this._x = t2, this._y = e2, this._z = n2, this._w = i, this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._w);
    }
    copy(t2) {
      return this._x = t2.x, this._y = t2.y, this._z = t2.z, this._w = t2.w, this._onChangeCallback(), this;
    }
    setFromEuler(t2, e2 = true) {
      const n2 = t2._x, i = t2._y, r = t2._z, s = t2._order, a = Math.cos, o = Math.sin, l = a(n2 / 2), c = a(i / 2), h = a(r / 2), u2 = o(n2 / 2), d2 = o(i / 2), p2 = o(r / 2);
      switch (s) {
        case "XYZ":
          this._x = u2 * c * h + l * d2 * p2, this._y = l * d2 * h - u2 * c * p2, this._z = l * c * p2 + u2 * d2 * h, this._w = l * c * h - u2 * d2 * p2;
          break;
        case "YXZ":
          this._x = u2 * c * h + l * d2 * p2, this._y = l * d2 * h - u2 * c * p2, this._z = l * c * p2 - u2 * d2 * h, this._w = l * c * h + u2 * d2 * p2;
          break;
        case "ZXY":
          this._x = u2 * c * h - l * d2 * p2, this._y = l * d2 * h + u2 * c * p2, this._z = l * c * p2 + u2 * d2 * h, this._w = l * c * h - u2 * d2 * p2;
          break;
        case "ZYX":
          this._x = u2 * c * h - l * d2 * p2, this._y = l * d2 * h + u2 * c * p2, this._z = l * c * p2 - u2 * d2 * h, this._w = l * c * h + u2 * d2 * p2;
          break;
        case "YZX":
          this._x = u2 * c * h + l * d2 * p2, this._y = l * d2 * h + u2 * c * p2, this._z = l * c * p2 - u2 * d2 * h, this._w = l * c * h - u2 * d2 * p2;
          break;
        case "XZY":
          this._x = u2 * c * h - l * d2 * p2, this._y = l * d2 * h - u2 * c * p2, this._z = l * c * p2 + u2 * d2 * h, this._w = l * c * h + u2 * d2 * p2;
          break;
        default:
          console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + s);
      }
      return true === e2 && this._onChangeCallback(), this;
    }
    setFromAxisAngle(t2, e2) {
      const n2 = e2 / 2, i = Math.sin(n2);
      return this._x = t2.x * i, this._y = t2.y * i, this._z = t2.z * i, this._w = Math.cos(n2), this._onChangeCallback(), this;
    }
    setFromRotationMatrix(t2) {
      const e2 = t2.elements, n2 = e2[0], i = e2[4], r = e2[8], s = e2[1], a = e2[5], o = e2[9], l = e2[2], c = e2[6], h = e2[10], u2 = n2 + a + h;
      if (u2 > 0) {
        const t3 = 0.5 / Math.sqrt(u2 + 1);
        this._w = 0.25 / t3, this._x = (c - o) * t3, this._y = (r - l) * t3, this._z = (s - i) * t3;
      } else if (n2 > a && n2 > h) {
        const t3 = 2 * Math.sqrt(1 + n2 - a - h);
        this._w = (c - o) / t3, this._x = 0.25 * t3, this._y = (i + s) / t3, this._z = (r + l) / t3;
      } else if (a > h) {
        const t3 = 2 * Math.sqrt(1 + a - n2 - h);
        this._w = (r - l) / t3, this._x = (i + s) / t3, this._y = 0.25 * t3, this._z = (o + c) / t3;
      } else {
        const t3 = 2 * Math.sqrt(1 + h - n2 - a);
        this._w = (s - i) / t3, this._x = (r + l) / t3, this._y = (o + c) / t3, this._z = 0.25 * t3;
      }
      return this._onChangeCallback(), this;
    }
    setFromUnitVectors(t2, e2) {
      let n2 = t2.dot(e2) + 1;
      return n2 < Number.EPSILON ? (n2 = 0, Math.abs(t2.x) > Math.abs(t2.z) ? (this._x = -t2.y, this._y = t2.x, this._z = 0, this._w = n2) : (this._x = 0, this._y = -t2.z, this._z = t2.y, this._w = n2)) : (this._x = t2.y * e2.z - t2.z * e2.y, this._y = t2.z * e2.x - t2.x * e2.z, this._z = t2.x * e2.y - t2.y * e2.x, this._w = n2), this.normalize();
    }
    angleTo(t2) {
      return 2 * Math.acos(Math.abs(Wn(this.dot(t2), -1, 1)));
    }
    rotateTowards(t2, e2) {
      const n2 = this.angleTo(t2);
      if (0 === n2) return this;
      const i = Math.min(1, e2 / n2);
      return this.slerp(t2, i), this;
    }
    identity() {
      return this.set(0, 0, 0, 1);
    }
    invert() {
      return this.conjugate();
    }
    conjugate() {
      return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
    }
    dot(t2) {
      return this._x * t2._x + this._y * t2._y + this._z * t2._z + this._w * t2._w;
    }
    lengthSq() {
      return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
    }
    length() {
      return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
    }
    normalize() {
      let t2 = this.length();
      return 0 === t2 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t2 = 1 / t2, this._x = this._x * t2, this._y = this._y * t2, this._z = this._z * t2, this._w = this._w * t2), this._onChangeCallback(), this;
    }
    multiply(t2) {
      return this.multiplyQuaternions(this, t2);
    }
    premultiply(t2) {
      return this.multiplyQuaternions(t2, this);
    }
    multiplyQuaternions(t2, e2) {
      const n2 = t2._x, i = t2._y, r = t2._z, s = t2._w, a = e2._x, o = e2._y, l = e2._z, c = e2._w;
      return this._x = n2 * c + s * a + i * l - r * o, this._y = i * c + s * o + r * a - n2 * l, this._z = r * c + s * l + n2 * o - i * a, this._w = s * c - n2 * a - i * o - r * l, this._onChangeCallback(), this;
    }
    slerp(t2, e2) {
      if (0 === e2) return this;
      if (1 === e2) return this.copy(t2);
      const n2 = this._x, i = this._y, r = this._z, s = this._w;
      let a = s * t2._w + n2 * t2._x + i * t2._y + r * t2._z;
      if (a < 0 ? (this._w = -t2._w, this._x = -t2._x, this._y = -t2._y, this._z = -t2._z, a = -a) : this.copy(t2), a >= 1) return this._w = s, this._x = n2, this._y = i, this._z = r, this;
      const o = 1 - a * a;
      if (o <= Number.EPSILON) {
        const t3 = 1 - e2;
        return this._w = t3 * s + e2 * this._w, this._x = t3 * n2 + e2 * this._x, this._y = t3 * i + e2 * this._y, this._z = t3 * r + e2 * this._z, this.normalize(), this;
      }
      const l = Math.sqrt(o), c = Math.atan2(l, a), h = Math.sin((1 - e2) * c) / l, u2 = Math.sin(e2 * c) / l;
      return this._w = s * h + this._w * u2, this._x = n2 * h + this._x * u2, this._y = i * h + this._y * u2, this._z = r * h + this._z * u2, this._onChangeCallback(), this;
    }
    slerpQuaternions(t2, e2, n2) {
      return this.copy(t2).slerp(e2, n2);
    }
    random() {
      const t2 = 2 * Math.PI * Math.random(), e2 = 2 * Math.PI * Math.random(), n2 = Math.random(), i = Math.sqrt(1 - n2), r = Math.sqrt(n2);
      return this.set(i * Math.sin(t2), i * Math.cos(t2), r * Math.sin(e2), r * Math.cos(e2));
    }
    equals(t2) {
      return t2._x === this._x && t2._y === this._y && t2._z === this._z && t2._w === this._w;
    }
    fromArray(t2, e2 = 0) {
      return this._x = t2[e2], this._y = t2[e2 + 1], this._z = t2[e2 + 2], this._w = t2[e2 + 3], this._onChangeCallback(), this;
    }
    toArray(t2 = [], e2 = 0) {
      return t2[e2] = this._x, t2[e2 + 1] = this._y, t2[e2 + 2] = this._z, t2[e2 + 3] = this._w, t2;
    }
    fromBufferAttribute(t2, e2) {
      return this._x = t2.getX(e2), this._y = t2.getY(e2), this._z = t2.getZ(e2), this._w = t2.getW(e2), this._onChangeCallback(), this;
    }
    toJSON() {
      return this.toArray();
    }
    _onChange(t2) {
      return this._onChangeCallback = t2, this;
    }
    _onChangeCallback() {
    }
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._w;
    }
  };
  var Ci = class _Ci {
    constructor(t2 = 0, e2 = 0, n2 = 0) {
      _Ci.prototype.isVector3 = true, this.x = t2, this.y = e2, this.z = n2;
    }
    set(t2, e2, n2) {
      return void 0 === n2 && (n2 = this.z), this.x = t2, this.y = e2, this.z = n2, this;
    }
    setScalar(t2) {
      return this.x = t2, this.y = t2, this.z = t2, this;
    }
    setX(t2) {
      return this.x = t2, this;
    }
    setY(t2) {
      return this.y = t2, this;
    }
    setZ(t2) {
      return this.z = t2, this;
    }
    setComponent(t2, e2) {
      switch (t2) {
        case 0:
          this.x = e2;
          break;
        case 1:
          this.y = e2;
          break;
        case 2:
          this.z = e2;
          break;
        default:
          throw new Error("index is out of range: " + t2);
      }
      return this;
    }
    getComponent(t2) {
      switch (t2) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        default:
          throw new Error("index is out of range: " + t2);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    copy(t2) {
      return this.x = t2.x, this.y = t2.y, this.z = t2.z, this;
    }
    add(t2) {
      return this.x += t2.x, this.y += t2.y, this.z += t2.z, this;
    }
    addScalar(t2) {
      return this.x += t2, this.y += t2, this.z += t2, this;
    }
    addVectors(t2, e2) {
      return this.x = t2.x + e2.x, this.y = t2.y + e2.y, this.z = t2.z + e2.z, this;
    }
    addScaledVector(t2, e2) {
      return this.x += t2.x * e2, this.y += t2.y * e2, this.z += t2.z * e2, this;
    }
    sub(t2) {
      return this.x -= t2.x, this.y -= t2.y, this.z -= t2.z, this;
    }
    subScalar(t2) {
      return this.x -= t2, this.y -= t2, this.z -= t2, this;
    }
    subVectors(t2, e2) {
      return this.x = t2.x - e2.x, this.y = t2.y - e2.y, this.z = t2.z - e2.z, this;
    }
    multiply(t2) {
      return this.x *= t2.x, this.y *= t2.y, this.z *= t2.z, this;
    }
    multiplyScalar(t2) {
      return this.x *= t2, this.y *= t2, this.z *= t2, this;
    }
    multiplyVectors(t2, e2) {
      return this.x = t2.x * e2.x, this.y = t2.y * e2.y, this.z = t2.z * e2.z, this;
    }
    applyEuler(t2) {
      return this.applyQuaternion(Pi.setFromEuler(t2));
    }
    applyAxisAngle(t2, e2) {
      return this.applyQuaternion(Pi.setFromAxisAngle(t2, e2));
    }
    applyMatrix3(t2) {
      const e2 = this.x, n2 = this.y, i = this.z, r = t2.elements;
      return this.x = r[0] * e2 + r[3] * n2 + r[6] * i, this.y = r[1] * e2 + r[4] * n2 + r[7] * i, this.z = r[2] * e2 + r[5] * n2 + r[8] * i, this;
    }
    applyNormalMatrix(t2) {
      return this.applyMatrix3(t2).normalize();
    }
    applyMatrix4(t2) {
      const e2 = this.x, n2 = this.y, i = this.z, r = t2.elements, s = 1 / (r[3] * e2 + r[7] * n2 + r[11] * i + r[15]);
      return this.x = (r[0] * e2 + r[4] * n2 + r[8] * i + r[12]) * s, this.y = (r[1] * e2 + r[5] * n2 + r[9] * i + r[13]) * s, this.z = (r[2] * e2 + r[6] * n2 + r[10] * i + r[14]) * s, this;
    }
    applyQuaternion(t2) {
      const e2 = this.x, n2 = this.y, i = this.z, r = t2.x, s = t2.y, a = t2.z, o = t2.w, l = 2 * (s * i - a * n2), c = 2 * (a * e2 - r * i), h = 2 * (r * n2 - s * e2);
      return this.x = e2 + o * l + s * h - a * c, this.y = n2 + o * c + a * l - r * h, this.z = i + o * h + r * c - s * l, this;
    }
    project(t2) {
      return this.applyMatrix4(t2.matrixWorldInverse).applyMatrix4(t2.projectionMatrix);
    }
    unproject(t2) {
      return this.applyMatrix4(t2.projectionMatrixInverse).applyMatrix4(t2.matrixWorld);
    }
    transformDirection(t2) {
      const e2 = this.x, n2 = this.y, i = this.z, r = t2.elements;
      return this.x = r[0] * e2 + r[4] * n2 + r[8] * i, this.y = r[1] * e2 + r[5] * n2 + r[9] * i, this.z = r[2] * e2 + r[6] * n2 + r[10] * i, this.normalize();
    }
    divide(t2) {
      return this.x /= t2.x, this.y /= t2.y, this.z /= t2.z, this;
    }
    divideScalar(t2) {
      return this.multiplyScalar(1 / t2);
    }
    min(t2) {
      return this.x = Math.min(this.x, t2.x), this.y = Math.min(this.y, t2.y), this.z = Math.min(this.z, t2.z), this;
    }
    max(t2) {
      return this.x = Math.max(this.x, t2.x), this.y = Math.max(this.y, t2.y), this.z = Math.max(this.z, t2.z), this;
    }
    clamp(t2, e2) {
      return this.x = Math.max(t2.x, Math.min(e2.x, this.x)), this.y = Math.max(t2.y, Math.min(e2.y, this.y)), this.z = Math.max(t2.z, Math.min(e2.z, this.z)), this;
    }
    clampScalar(t2, e2) {
      return this.x = Math.max(t2, Math.min(e2, this.x)), this.y = Math.max(t2, Math.min(e2, this.y)), this.z = Math.max(t2, Math.min(e2, this.z)), this;
    }
    clampLength(t2, e2) {
      const n2 = this.length();
      return this.divideScalar(n2 || 1).multiplyScalar(Math.max(t2, Math.min(e2, n2)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
    }
    dot(t2) {
      return this.x * t2.x + this.y * t2.y + this.z * t2.z;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(t2) {
      return this.normalize().multiplyScalar(t2);
    }
    lerp(t2, e2) {
      return this.x += (t2.x - this.x) * e2, this.y += (t2.y - this.y) * e2, this.z += (t2.z - this.z) * e2, this;
    }
    lerpVectors(t2, e2, n2) {
      return this.x = t2.x + (e2.x - t2.x) * n2, this.y = t2.y + (e2.y - t2.y) * n2, this.z = t2.z + (e2.z - t2.z) * n2, this;
    }
    cross(t2) {
      return this.crossVectors(this, t2);
    }
    crossVectors(t2, e2) {
      const n2 = t2.x, i = t2.y, r = t2.z, s = e2.x, a = e2.y, o = e2.z;
      return this.x = i * o - r * a, this.y = r * s - n2 * o, this.z = n2 * a - i * s, this;
    }
    projectOnVector(t2) {
      const e2 = t2.lengthSq();
      if (0 === e2) return this.set(0, 0, 0);
      const n2 = t2.dot(this) / e2;
      return this.copy(t2).multiplyScalar(n2);
    }
    projectOnPlane(t2) {
      return Ii.copy(this).projectOnVector(t2), this.sub(Ii);
    }
    reflect(t2) {
      return this.sub(Ii.copy(t2).multiplyScalar(2 * this.dot(t2)));
    }
    angleTo(t2) {
      const e2 = Math.sqrt(this.lengthSq() * t2.lengthSq());
      if (0 === e2) return Math.PI / 2;
      const n2 = this.dot(t2) / e2;
      return Math.acos(Wn(n2, -1, 1));
    }
    distanceTo(t2) {
      return Math.sqrt(this.distanceToSquared(t2));
    }
    distanceToSquared(t2) {
      const e2 = this.x - t2.x, n2 = this.y - t2.y, i = this.z - t2.z;
      return e2 * e2 + n2 * n2 + i * i;
    }
    manhattanDistanceTo(t2) {
      return Math.abs(this.x - t2.x) + Math.abs(this.y - t2.y) + Math.abs(this.z - t2.z);
    }
    setFromSpherical(t2) {
      return this.setFromSphericalCoords(t2.radius, t2.phi, t2.theta);
    }
    setFromSphericalCoords(t2, e2, n2) {
      const i = Math.sin(e2) * t2;
      return this.x = i * Math.sin(n2), this.y = Math.cos(e2) * t2, this.z = i * Math.cos(n2), this;
    }
    setFromCylindrical(t2) {
      return this.setFromCylindricalCoords(t2.radius, t2.theta, t2.y);
    }
    setFromCylindricalCoords(t2, e2, n2) {
      return this.x = t2 * Math.sin(e2), this.y = n2, this.z = t2 * Math.cos(e2), this;
    }
    setFromMatrixPosition(t2) {
      const e2 = t2.elements;
      return this.x = e2[12], this.y = e2[13], this.z = e2[14], this;
    }
    setFromMatrixScale(t2) {
      const e2 = this.setFromMatrixColumn(t2, 0).length(), n2 = this.setFromMatrixColumn(t2, 1).length(), i = this.setFromMatrixColumn(t2, 2).length();
      return this.x = e2, this.y = n2, this.z = i, this;
    }
    setFromMatrixColumn(t2, e2) {
      return this.fromArray(t2.elements, 4 * e2);
    }
    setFromMatrix3Column(t2, e2) {
      return this.fromArray(t2.elements, 3 * e2);
    }
    setFromEuler(t2) {
      return this.x = t2._x, this.y = t2._y, this.z = t2._z, this;
    }
    setFromColor(t2) {
      return this.x = t2.r, this.y = t2.g, this.z = t2.b, this;
    }
    equals(t2) {
      return t2.x === this.x && t2.y === this.y && t2.z === this.z;
    }
    fromArray(t2, e2 = 0) {
      return this.x = t2[e2], this.y = t2[e2 + 1], this.z = t2[e2 + 2], this;
    }
    toArray(t2 = [], e2 = 0) {
      return t2[e2] = this.x, t2[e2 + 1] = this.y, t2[e2 + 2] = this.z, t2;
    }
    fromBufferAttribute(t2, e2) {
      return this.x = t2.getX(e2), this.y = t2.getY(e2), this.z = t2.getZ(e2), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
    }
    randomDirection() {
      const t2 = Math.random() * Math.PI * 2, e2 = 2 * Math.random() - 1, n2 = Math.sqrt(1 - e2 * e2);
      return this.x = n2 * Math.cos(t2), this.y = e2, this.z = n2 * Math.sin(t2), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z;
    }
  };
  var Ii = new Ci();
  var Pi = new Ri();
  var Li = class {
    constructor(t2 = new Ci(1 / 0, 1 / 0, 1 / 0), e2 = new Ci(-1 / 0, -1 / 0, -1 / 0)) {
      this.isBox3 = true, this.min = t2, this.max = e2;
    }
    set(t2, e2) {
      return this.min.copy(t2), this.max.copy(e2), this;
    }
    setFromArray(t2) {
      this.makeEmpty();
      for (let e2 = 0, n2 = t2.length; e2 < n2; e2 += 3) this.expandByPoint(Di.fromArray(t2, e2));
      return this;
    }
    setFromBufferAttribute(t2) {
      this.makeEmpty();
      for (let e2 = 0, n2 = t2.count; e2 < n2; e2++) this.expandByPoint(Di.fromBufferAttribute(t2, e2));
      return this;
    }
    setFromPoints(t2) {
      this.makeEmpty();
      for (let e2 = 0, n2 = t2.length; e2 < n2; e2++) this.expandByPoint(t2[e2]);
      return this;
    }
    setFromCenterAndSize(t2, e2) {
      const n2 = Di.copy(e2).multiplyScalar(0.5);
      return this.min.copy(t2).sub(n2), this.max.copy(t2).add(n2), this;
    }
    setFromObject(t2, e2 = false) {
      return this.makeEmpty(), this.expandByObject(t2, e2);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t2) {
      return this.min.copy(t2.min), this.max.copy(t2.max), this;
    }
    makeEmpty() {
      return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
    }
    getCenter(t2) {
      return this.isEmpty() ? t2.set(0, 0, 0) : t2.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    getSize(t2) {
      return this.isEmpty() ? t2.set(0, 0, 0) : t2.subVectors(this.max, this.min);
    }
    expandByPoint(t2) {
      return this.min.min(t2), this.max.max(t2), this;
    }
    expandByVector(t2) {
      return this.min.sub(t2), this.max.add(t2), this;
    }
    expandByScalar(t2) {
      return this.min.addScalar(-t2), this.max.addScalar(t2), this;
    }
    expandByObject(t2, e2 = false) {
      t2.updateWorldMatrix(false, false);
      const n2 = t2.geometry;
      if (void 0 !== n2) {
        const i2 = n2.getAttribute("position");
        if (true === e2 && void 0 !== i2 && true !== t2.isInstancedMesh) for (let e3 = 0, n3 = i2.count; e3 < n3; e3++) true === t2.isMesh ? t2.getVertexPosition(e3, Di) : Di.fromBufferAttribute(i2, e3), Di.applyMatrix4(t2.matrixWorld), this.expandByPoint(Di);
        else void 0 !== t2.boundingBox ? (null === t2.boundingBox && t2.computeBoundingBox(), Ni.copy(t2.boundingBox)) : (null === n2.boundingBox && n2.computeBoundingBox(), Ni.copy(n2.boundingBox)), Ni.applyMatrix4(t2.matrixWorld), this.union(Ni);
      }
      const i = t2.children;
      for (let t3 = 0, n3 = i.length; t3 < n3; t3++) this.expandByObject(i[t3], e2);
      return this;
    }
    containsPoint(t2) {
      return t2.x >= this.min.x && t2.x <= this.max.x && t2.y >= this.min.y && t2.y <= this.max.y && t2.z >= this.min.z && t2.z <= this.max.z;
    }
    containsBox(t2) {
      return this.min.x <= t2.min.x && t2.max.x <= this.max.x && this.min.y <= t2.min.y && t2.max.y <= this.max.y && this.min.z <= t2.min.z && t2.max.z <= this.max.z;
    }
    getParameter(t2, e2) {
      return e2.set((t2.x - this.min.x) / (this.max.x - this.min.x), (t2.y - this.min.y) / (this.max.y - this.min.y), (t2.z - this.min.z) / (this.max.z - this.min.z));
    }
    intersectsBox(t2) {
      return t2.max.x >= this.min.x && t2.min.x <= this.max.x && t2.max.y >= this.min.y && t2.min.y <= this.max.y && t2.max.z >= this.min.z && t2.min.z <= this.max.z;
    }
    intersectsSphere(t2) {
      return this.clampPoint(t2.center, Di), Di.distanceToSquared(t2.center) <= t2.radius * t2.radius;
    }
    intersectsPlane(t2) {
      let e2, n2;
      return t2.normal.x > 0 ? (e2 = t2.normal.x * this.min.x, n2 = t2.normal.x * this.max.x) : (e2 = t2.normal.x * this.max.x, n2 = t2.normal.x * this.min.x), t2.normal.y > 0 ? (e2 += t2.normal.y * this.min.y, n2 += t2.normal.y * this.max.y) : (e2 += t2.normal.y * this.max.y, n2 += t2.normal.y * this.min.y), t2.normal.z > 0 ? (e2 += t2.normal.z * this.min.z, n2 += t2.normal.z * this.max.z) : (e2 += t2.normal.z * this.max.z, n2 += t2.normal.z * this.min.z), e2 <= -t2.constant && n2 >= -t2.constant;
    }
    intersectsTriangle(t2) {
      if (this.isEmpty()) return false;
      this.getCenter(Hi), Gi.subVectors(this.max, Hi), Oi.subVectors(t2.a, Hi), Fi.subVectors(t2.b, Hi), Bi.subVectors(t2.c, Hi), zi.subVectors(Fi, Oi), ki.subVectors(Bi, Fi), Vi.subVectors(Oi, Bi);
      let e2 = [0, -zi.z, zi.y, 0, -ki.z, ki.y, 0, -Vi.z, Vi.y, zi.z, 0, -zi.x, ki.z, 0, -ki.x, Vi.z, 0, -Vi.x, -zi.y, zi.x, 0, -ki.y, ki.x, 0, -Vi.y, Vi.x, 0];
      return !!ji(e2, Oi, Fi, Bi, Gi) && (e2 = [1, 0, 0, 0, 1, 0, 0, 0, 1], !!ji(e2, Oi, Fi, Bi, Gi) && (Wi.crossVectors(zi, ki), e2 = [Wi.x, Wi.y, Wi.z], ji(e2, Oi, Fi, Bi, Gi)));
    }
    clampPoint(t2, e2) {
      return e2.copy(t2).clamp(this.min, this.max);
    }
    distanceToPoint(t2) {
      return this.clampPoint(t2, Di).distanceTo(t2);
    }
    getBoundingSphere(t2) {
      return this.isEmpty() ? t2.makeEmpty() : (this.getCenter(t2.center), t2.radius = 0.5 * this.getSize(Di).length()), t2;
    }
    intersect(t2) {
      return this.min.max(t2.min), this.max.min(t2.max), this.isEmpty() && this.makeEmpty(), this;
    }
    union(t2) {
      return this.min.min(t2.min), this.max.max(t2.max), this;
    }
    applyMatrix4(t2) {
      return this.isEmpty() || (Ui[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t2), Ui[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t2), Ui[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t2), Ui[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t2), Ui[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t2), Ui[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t2), Ui[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t2), Ui[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t2), this.setFromPoints(Ui)), this;
    }
    translate(t2) {
      return this.min.add(t2), this.max.add(t2), this;
    }
    equals(t2) {
      return t2.min.equals(this.min) && t2.max.equals(this.max);
    }
  };
  var Ui = [new Ci(), new Ci(), new Ci(), new Ci(), new Ci(), new Ci(), new Ci(), new Ci()];
  var Di = new Ci();
  var Ni = new Li();
  var Oi = new Ci();
  var Fi = new Ci();
  var Bi = new Ci();
  var zi = new Ci();
  var ki = new Ci();
  var Vi = new Ci();
  var Hi = new Ci();
  var Gi = new Ci();
  var Wi = new Ci();
  var Xi = new Ci();
  function ji(t2, e2, n2, i, r) {
    for (let s = 0, a = t2.length - 3; s <= a; s += 3) {
      Xi.fromArray(t2, s);
      const a2 = r.x * Math.abs(Xi.x) + r.y * Math.abs(Xi.y) + r.z * Math.abs(Xi.z), o = e2.dot(Xi), l = n2.dot(Xi), c = i.dot(Xi);
      if (Math.max(-Math.max(o, l, c), Math.min(o, l, c)) > a2) return false;
    }
    return true;
  }
  var qi = new Li();
  var Yi = new Ci();
  var Zi = new Ci();
  var Ji = class {
    constructor(t2 = new Ci(), e2 = -1) {
      this.isSphere = true, this.center = t2, this.radius = e2;
    }
    set(t2, e2) {
      return this.center.copy(t2), this.radius = e2, this;
    }
    setFromPoints(t2, e2) {
      const n2 = this.center;
      void 0 !== e2 ? n2.copy(e2) : qi.setFromPoints(t2).getCenter(n2);
      let i = 0;
      for (let e3 = 0, r = t2.length; e3 < r; e3++) i = Math.max(i, n2.distanceToSquared(t2[e3]));
      return this.radius = Math.sqrt(i), this;
    }
    copy(t2) {
      return this.center.copy(t2.center), this.radius = t2.radius, this;
    }
    isEmpty() {
      return this.radius < 0;
    }
    makeEmpty() {
      return this.center.set(0, 0, 0), this.radius = -1, this;
    }
    containsPoint(t2) {
      return t2.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(t2) {
      return t2.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(t2) {
      const e2 = this.radius + t2.radius;
      return t2.center.distanceToSquared(this.center) <= e2 * e2;
    }
    intersectsBox(t2) {
      return t2.intersectsSphere(this);
    }
    intersectsPlane(t2) {
      return Math.abs(t2.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(t2, e2) {
      const n2 = this.center.distanceToSquared(t2);
      return e2.copy(t2), n2 > this.radius * this.radius && (e2.sub(this.center).normalize(), e2.multiplyScalar(this.radius).add(this.center)), e2;
    }
    getBoundingBox(t2) {
      return this.isEmpty() ? (t2.makeEmpty(), t2) : (t2.set(this.center, this.center), t2.expandByScalar(this.radius), t2);
    }
    applyMatrix4(t2) {
      return this.center.applyMatrix4(t2), this.radius = this.radius * t2.getMaxScaleOnAxis(), this;
    }
    translate(t2) {
      return this.center.add(t2), this;
    }
    expandByPoint(t2) {
      if (this.isEmpty()) return this.center.copy(t2), this.radius = 0, this;
      Yi.subVectors(t2, this.center);
      const e2 = Yi.lengthSq();
      if (e2 > this.radius * this.radius) {
        const t3 = Math.sqrt(e2), n2 = 0.5 * (t3 - this.radius);
        this.center.addScaledVector(Yi, n2 / t3), this.radius += n2;
      }
      return this;
    }
    union(t2) {
      return t2.isEmpty() ? this : this.isEmpty() ? (this.copy(t2), this) : (true === this.center.equals(t2.center) ? this.radius = Math.max(this.radius, t2.radius) : (Zi.subVectors(t2.center, this.center).setLength(t2.radius), this.expandByPoint(Yi.copy(t2.center).add(Zi)), this.expandByPoint(Yi.copy(t2.center).sub(Zi))), this);
    }
    equals(t2) {
      return t2.center.equals(this.center) && t2.radius === this.radius;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  var Ki = new Ci();
  var $i = new Ci();
  var Qi = new Ci();
  var tr = new Ci();
  var er = new Ci();
  var nr = new Ci();
  var ir = new Ci();
  var rr = class {
    constructor(t2 = new Ci(), e2 = new Ci(0, 0, -1)) {
      this.origin = t2, this.direction = e2;
    }
    set(t2, e2) {
      return this.origin.copy(t2), this.direction.copy(e2), this;
    }
    copy(t2) {
      return this.origin.copy(t2.origin), this.direction.copy(t2.direction), this;
    }
    at(t2, e2) {
      return e2.copy(this.origin).addScaledVector(this.direction, t2);
    }
    lookAt(t2) {
      return this.direction.copy(t2).sub(this.origin).normalize(), this;
    }
    recast(t2) {
      return this.origin.copy(this.at(t2, Ki)), this;
    }
    closestPointToPoint(t2, e2) {
      e2.subVectors(t2, this.origin);
      const n2 = e2.dot(this.direction);
      return n2 < 0 ? e2.copy(this.origin) : e2.copy(this.origin).addScaledVector(this.direction, n2);
    }
    distanceToPoint(t2) {
      return Math.sqrt(this.distanceSqToPoint(t2));
    }
    distanceSqToPoint(t2) {
      const e2 = Ki.subVectors(t2, this.origin).dot(this.direction);
      return e2 < 0 ? this.origin.distanceToSquared(t2) : (Ki.copy(this.origin).addScaledVector(this.direction, e2), Ki.distanceToSquared(t2));
    }
    distanceSqToSegment(t2, e2, n2, i) {
      $i.copy(t2).add(e2).multiplyScalar(0.5), Qi.copy(e2).sub(t2).normalize(), tr.copy(this.origin).sub($i);
      const r = 0.5 * t2.distanceTo(e2), s = -this.direction.dot(Qi), a = tr.dot(this.direction), o = -tr.dot(Qi), l = tr.lengthSq(), c = Math.abs(1 - s * s);
      let h, u2, d2, p2;
      if (c > 0) if (h = s * o - a, u2 = s * a - o, p2 = r * c, h >= 0) if (u2 >= -p2) if (u2 <= p2) {
        const t3 = 1 / c;
        h *= t3, u2 *= t3, d2 = h * (h + s * u2 + 2 * a) + u2 * (s * h + u2 + 2 * o) + l;
      } else u2 = r, h = Math.max(0, -(s * u2 + a)), d2 = -h * h + u2 * (u2 + 2 * o) + l;
      else u2 = -r, h = Math.max(0, -(s * u2 + a)), d2 = -h * h + u2 * (u2 + 2 * o) + l;
      else u2 <= -p2 ? (h = Math.max(0, -(-s * r + a)), u2 = h > 0 ? -r : Math.min(Math.max(-r, -o), r), d2 = -h * h + u2 * (u2 + 2 * o) + l) : u2 <= p2 ? (h = 0, u2 = Math.min(Math.max(-r, -o), r), d2 = u2 * (u2 + 2 * o) + l) : (h = Math.max(0, -(s * r + a)), u2 = h > 0 ? r : Math.min(Math.max(-r, -o), r), d2 = -h * h + u2 * (u2 + 2 * o) + l);
      else u2 = s > 0 ? -r : r, h = Math.max(0, -(s * u2 + a)), d2 = -h * h + u2 * (u2 + 2 * o) + l;
      return n2 && n2.copy(this.origin).addScaledVector(this.direction, h), i && i.copy($i).addScaledVector(Qi, u2), d2;
    }
    intersectSphere(t2, e2) {
      Ki.subVectors(t2.center, this.origin);
      const n2 = Ki.dot(this.direction), i = Ki.dot(Ki) - n2 * n2, r = t2.radius * t2.radius;
      if (i > r) return null;
      const s = Math.sqrt(r - i), a = n2 - s, o = n2 + s;
      return o < 0 ? null : a < 0 ? this.at(o, e2) : this.at(a, e2);
    }
    intersectsSphere(t2) {
      return this.distanceSqToPoint(t2.center) <= t2.radius * t2.radius;
    }
    distanceToPlane(t2) {
      const e2 = t2.normal.dot(this.direction);
      if (0 === e2) return 0 === t2.distanceToPoint(this.origin) ? 0 : null;
      const n2 = -(this.origin.dot(t2.normal) + t2.constant) / e2;
      return n2 >= 0 ? n2 : null;
    }
    intersectPlane(t2, e2) {
      const n2 = this.distanceToPlane(t2);
      return null === n2 ? null : this.at(n2, e2);
    }
    intersectsPlane(t2) {
      const e2 = t2.distanceToPoint(this.origin);
      if (0 === e2) return true;
      return t2.normal.dot(this.direction) * e2 < 0;
    }
    intersectBox(t2, e2) {
      let n2, i, r, s, a, o;
      const l = 1 / this.direction.x, c = 1 / this.direction.y, h = 1 / this.direction.z, u2 = this.origin;
      return l >= 0 ? (n2 = (t2.min.x - u2.x) * l, i = (t2.max.x - u2.x) * l) : (n2 = (t2.max.x - u2.x) * l, i = (t2.min.x - u2.x) * l), c >= 0 ? (r = (t2.min.y - u2.y) * c, s = (t2.max.y - u2.y) * c) : (r = (t2.max.y - u2.y) * c, s = (t2.min.y - u2.y) * c), n2 > s || r > i ? null : ((r > n2 || isNaN(n2)) && (n2 = r), (s < i || isNaN(i)) && (i = s), h >= 0 ? (a = (t2.min.z - u2.z) * h, o = (t2.max.z - u2.z) * h) : (a = (t2.max.z - u2.z) * h, o = (t2.min.z - u2.z) * h), n2 > o || a > i ? null : ((a > n2 || n2 != n2) && (n2 = a), (o < i || i != i) && (i = o), i < 0 ? null : this.at(n2 >= 0 ? n2 : i, e2)));
    }
    intersectsBox(t2) {
      return null !== this.intersectBox(t2, Ki);
    }
    intersectTriangle(t2, e2, n2, i, r) {
      er.subVectors(e2, t2), nr.subVectors(n2, t2), ir.crossVectors(er, nr);
      let s, a = this.direction.dot(ir);
      if (a > 0) {
        if (i) return null;
        s = 1;
      } else {
        if (!(a < 0)) return null;
        s = -1, a = -a;
      }
      tr.subVectors(this.origin, t2);
      const o = s * this.direction.dot(nr.crossVectors(tr, nr));
      if (o < 0) return null;
      const l = s * this.direction.dot(er.cross(tr));
      if (l < 0) return null;
      if (o + l > a) return null;
      const c = -s * tr.dot(ir);
      return c < 0 ? null : this.at(c / a, r);
    }
    applyMatrix4(t2) {
      return this.origin.applyMatrix4(t2), this.direction.transformDirection(t2), this;
    }
    equals(t2) {
      return t2.origin.equals(this.origin) && t2.direction.equals(this.direction);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  var sr = class _sr {
    constructor(t2, e2, n2, i, r, s, a, o, l, c, h, u2, d2, p2, m, f) {
      _sr.prototype.isMatrix4 = true, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], void 0 !== t2 && this.set(t2, e2, n2, i, r, s, a, o, l, c, h, u2, d2, p2, m, f);
    }
    set(t2, e2, n2, i, r, s, a, o, l, c, h, u2, d2, p2, m, f) {
      const g2 = this.elements;
      return g2[0] = t2, g2[4] = e2, g2[8] = n2, g2[12] = i, g2[1] = r, g2[5] = s, g2[9] = a, g2[13] = o, g2[2] = l, g2[6] = c, g2[10] = h, g2[14] = u2, g2[3] = d2, g2[7] = p2, g2[11] = m, g2[15] = f, this;
    }
    identity() {
      return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    clone() {
      return new _sr().fromArray(this.elements);
    }
    copy(t2) {
      const e2 = this.elements, n2 = t2.elements;
      return e2[0] = n2[0], e2[1] = n2[1], e2[2] = n2[2], e2[3] = n2[3], e2[4] = n2[4], e2[5] = n2[5], e2[6] = n2[6], e2[7] = n2[7], e2[8] = n2[8], e2[9] = n2[9], e2[10] = n2[10], e2[11] = n2[11], e2[12] = n2[12], e2[13] = n2[13], e2[14] = n2[14], e2[15] = n2[15], this;
    }
    copyPosition(t2) {
      const e2 = this.elements, n2 = t2.elements;
      return e2[12] = n2[12], e2[13] = n2[13], e2[14] = n2[14], this;
    }
    setFromMatrix3(t2) {
      const e2 = t2.elements;
      return this.set(e2[0], e2[3], e2[6], 0, e2[1], e2[4], e2[7], 0, e2[2], e2[5], e2[8], 0, 0, 0, 0, 1), this;
    }
    extractBasis(t2, e2, n2) {
      return t2.setFromMatrixColumn(this, 0), e2.setFromMatrixColumn(this, 1), n2.setFromMatrixColumn(this, 2), this;
    }
    makeBasis(t2, e2, n2) {
      return this.set(t2.x, e2.x, n2.x, 0, t2.y, e2.y, n2.y, 0, t2.z, e2.z, n2.z, 0, 0, 0, 0, 1), this;
    }
    extractRotation(t2) {
      const e2 = this.elements, n2 = t2.elements, i = 1 / ar.setFromMatrixColumn(t2, 0).length(), r = 1 / ar.setFromMatrixColumn(t2, 1).length(), s = 1 / ar.setFromMatrixColumn(t2, 2).length();
      return e2[0] = n2[0] * i, e2[1] = n2[1] * i, e2[2] = n2[2] * i, e2[3] = 0, e2[4] = n2[4] * r, e2[5] = n2[5] * r, e2[6] = n2[6] * r, e2[7] = 0, e2[8] = n2[8] * s, e2[9] = n2[9] * s, e2[10] = n2[10] * s, e2[11] = 0, e2[12] = 0, e2[13] = 0, e2[14] = 0, e2[15] = 1, this;
    }
    makeRotationFromEuler(t2) {
      const e2 = this.elements, n2 = t2.x, i = t2.y, r = t2.z, s = Math.cos(n2), a = Math.sin(n2), o = Math.cos(i), l = Math.sin(i), c = Math.cos(r), h = Math.sin(r);
      if ("XYZ" === t2.order) {
        const t3 = s * c, n3 = s * h, i2 = a * c, r2 = a * h;
        e2[0] = o * c, e2[4] = -o * h, e2[8] = l, e2[1] = n3 + i2 * l, e2[5] = t3 - r2 * l, e2[9] = -a * o, e2[2] = r2 - t3 * l, e2[6] = i2 + n3 * l, e2[10] = s * o;
      } else if ("YXZ" === t2.order) {
        const t3 = o * c, n3 = o * h, i2 = l * c, r2 = l * h;
        e2[0] = t3 + r2 * a, e2[4] = i2 * a - n3, e2[8] = s * l, e2[1] = s * h, e2[5] = s * c, e2[9] = -a, e2[2] = n3 * a - i2, e2[6] = r2 + t3 * a, e2[10] = s * o;
      } else if ("ZXY" === t2.order) {
        const t3 = o * c, n3 = o * h, i2 = l * c, r2 = l * h;
        e2[0] = t3 - r2 * a, e2[4] = -s * h, e2[8] = i2 + n3 * a, e2[1] = n3 + i2 * a, e2[5] = s * c, e2[9] = r2 - t3 * a, e2[2] = -s * l, e2[6] = a, e2[10] = s * o;
      } else if ("ZYX" === t2.order) {
        const t3 = s * c, n3 = s * h, i2 = a * c, r2 = a * h;
        e2[0] = o * c, e2[4] = i2 * l - n3, e2[8] = t3 * l + r2, e2[1] = o * h, e2[5] = r2 * l + t3, e2[9] = n3 * l - i2, e2[2] = -l, e2[6] = a * o, e2[10] = s * o;
      } else if ("YZX" === t2.order) {
        const t3 = s * o, n3 = s * l, i2 = a * o, r2 = a * l;
        e2[0] = o * c, e2[4] = r2 - t3 * h, e2[8] = i2 * h + n3, e2[1] = h, e2[5] = s * c, e2[9] = -a * c, e2[2] = -l * c, e2[6] = n3 * h + i2, e2[10] = t3 - r2 * h;
      } else if ("XZY" === t2.order) {
        const t3 = s * o, n3 = s * l, i2 = a * o, r2 = a * l;
        e2[0] = o * c, e2[4] = -h, e2[8] = l * c, e2[1] = t3 * h + r2, e2[5] = s * c, e2[9] = n3 * h - i2, e2[2] = i2 * h - n3, e2[6] = a * c, e2[10] = r2 * h + t3;
      }
      return e2[3] = 0, e2[7] = 0, e2[11] = 0, e2[12] = 0, e2[13] = 0, e2[14] = 0, e2[15] = 1, this;
    }
    makeRotationFromQuaternion(t2) {
      return this.compose(lr, t2, cr);
    }
    lookAt(t2, e2, n2) {
      const i = this.elements;
      return dr.subVectors(t2, e2), 0 === dr.lengthSq() && (dr.z = 1), dr.normalize(), hr.crossVectors(n2, dr), 0 === hr.lengthSq() && (1 === Math.abs(n2.z) ? dr.x += 1e-4 : dr.z += 1e-4, dr.normalize(), hr.crossVectors(n2, dr)), hr.normalize(), ur.crossVectors(dr, hr), i[0] = hr.x, i[4] = ur.x, i[8] = dr.x, i[1] = hr.y, i[5] = ur.y, i[9] = dr.y, i[2] = hr.z, i[6] = ur.z, i[10] = dr.z, this;
    }
    multiply(t2) {
      return this.multiplyMatrices(this, t2);
    }
    premultiply(t2) {
      return this.multiplyMatrices(t2, this);
    }
    multiplyMatrices(t2, e2) {
      const n2 = t2.elements, i = e2.elements, r = this.elements, s = n2[0], a = n2[4], o = n2[8], l = n2[12], c = n2[1], h = n2[5], u2 = n2[9], d2 = n2[13], p2 = n2[2], m = n2[6], f = n2[10], g2 = n2[14], v = n2[3], _ = n2[7], x = n2[11], y2 = n2[15], M3 = i[0], S3 = i[4], b = i[8], T = i[12], w2 = i[1], E2 = i[5], A2 = i[9], R2 = i[13], C3 = i[2], I2 = i[6], P2 = i[10], L2 = i[14], U2 = i[3], D2 = i[7], N2 = i[11], O2 = i[15];
      return r[0] = s * M3 + a * w2 + o * C3 + l * U2, r[4] = s * S3 + a * E2 + o * I2 + l * D2, r[8] = s * b + a * A2 + o * P2 + l * N2, r[12] = s * T + a * R2 + o * L2 + l * O2, r[1] = c * M3 + h * w2 + u2 * C3 + d2 * U2, r[5] = c * S3 + h * E2 + u2 * I2 + d2 * D2, r[9] = c * b + h * A2 + u2 * P2 + d2 * N2, r[13] = c * T + h * R2 + u2 * L2 + d2 * O2, r[2] = p2 * M3 + m * w2 + f * C3 + g2 * U2, r[6] = p2 * S3 + m * E2 + f * I2 + g2 * D2, r[10] = p2 * b + m * A2 + f * P2 + g2 * N2, r[14] = p2 * T + m * R2 + f * L2 + g2 * O2, r[3] = v * M3 + _ * w2 + x * C3 + y2 * U2, r[7] = v * S3 + _ * E2 + x * I2 + y2 * D2, r[11] = v * b + _ * A2 + x * P2 + y2 * N2, r[15] = v * T + _ * R2 + x * L2 + y2 * O2, this;
    }
    multiplyScalar(t2) {
      const e2 = this.elements;
      return e2[0] *= t2, e2[4] *= t2, e2[8] *= t2, e2[12] *= t2, e2[1] *= t2, e2[5] *= t2, e2[9] *= t2, e2[13] *= t2, e2[2] *= t2, e2[6] *= t2, e2[10] *= t2, e2[14] *= t2, e2[3] *= t2, e2[7] *= t2, e2[11] *= t2, e2[15] *= t2, this;
    }
    determinant() {
      const t2 = this.elements, e2 = t2[0], n2 = t2[4], i = t2[8], r = t2[12], s = t2[1], a = t2[5], o = t2[9], l = t2[13], c = t2[2], h = t2[6], u2 = t2[10], d2 = t2[14];
      return t2[3] * (+r * o * h - i * l * h - r * a * u2 + n2 * l * u2 + i * a * d2 - n2 * o * d2) + t2[7] * (+e2 * o * d2 - e2 * l * u2 + r * s * u2 - i * s * d2 + i * l * c - r * o * c) + t2[11] * (+e2 * l * h - e2 * a * d2 - r * s * h + n2 * s * d2 + r * a * c - n2 * l * c) + t2[15] * (-i * a * c - e2 * o * h + e2 * a * u2 + i * s * h - n2 * s * u2 + n2 * o * c);
    }
    transpose() {
      const t2 = this.elements;
      let e2;
      return e2 = t2[1], t2[1] = t2[4], t2[4] = e2, e2 = t2[2], t2[2] = t2[8], t2[8] = e2, e2 = t2[6], t2[6] = t2[9], t2[9] = e2, e2 = t2[3], t2[3] = t2[12], t2[12] = e2, e2 = t2[7], t2[7] = t2[13], t2[13] = e2, e2 = t2[11], t2[11] = t2[14], t2[14] = e2, this;
    }
    setPosition(t2, e2, n2) {
      const i = this.elements;
      return t2.isVector3 ? (i[12] = t2.x, i[13] = t2.y, i[14] = t2.z) : (i[12] = t2, i[13] = e2, i[14] = n2), this;
    }
    invert() {
      const t2 = this.elements, e2 = t2[0], n2 = t2[1], i = t2[2], r = t2[3], s = t2[4], a = t2[5], o = t2[6], l = t2[7], c = t2[8], h = t2[9], u2 = t2[10], d2 = t2[11], p2 = t2[12], m = t2[13], f = t2[14], g2 = t2[15], v = h * f * l - m * u2 * l + m * o * d2 - a * f * d2 - h * o * g2 + a * u2 * g2, _ = p2 * u2 * l - c * f * l - p2 * o * d2 + s * f * d2 + c * o * g2 - s * u2 * g2, x = c * m * l - p2 * h * l + p2 * a * d2 - s * m * d2 - c * a * g2 + s * h * g2, y2 = p2 * h * o - c * m * o - p2 * a * u2 + s * m * u2 + c * a * f - s * h * f, M3 = e2 * v + n2 * _ + i * x + r * y2;
      if (0 === M3) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      const S3 = 1 / M3;
      return t2[0] = v * S3, t2[1] = (m * u2 * r - h * f * r - m * i * d2 + n2 * f * d2 + h * i * g2 - n2 * u2 * g2) * S3, t2[2] = (a * f * r - m * o * r + m * i * l - n2 * f * l - a * i * g2 + n2 * o * g2) * S3, t2[3] = (h * o * r - a * u2 * r - h * i * l + n2 * u2 * l + a * i * d2 - n2 * o * d2) * S3, t2[4] = _ * S3, t2[5] = (c * f * r - p2 * u2 * r + p2 * i * d2 - e2 * f * d2 - c * i * g2 + e2 * u2 * g2) * S3, t2[6] = (p2 * o * r - s * f * r - p2 * i * l + e2 * f * l + s * i * g2 - e2 * o * g2) * S3, t2[7] = (s * u2 * r - c * o * r + c * i * l - e2 * u2 * l - s * i * d2 + e2 * o * d2) * S3, t2[8] = x * S3, t2[9] = (p2 * h * r - c * m * r - p2 * n2 * d2 + e2 * m * d2 + c * n2 * g2 - e2 * h * g2) * S3, t2[10] = (s * m * r - p2 * a * r + p2 * n2 * l - e2 * m * l - s * n2 * g2 + e2 * a * g2) * S3, t2[11] = (c * a * r - s * h * r - c * n2 * l + e2 * h * l + s * n2 * d2 - e2 * a * d2) * S3, t2[12] = y2 * S3, t2[13] = (c * m * i - p2 * h * i + p2 * n2 * u2 - e2 * m * u2 - c * n2 * f + e2 * h * f) * S3, t2[14] = (p2 * a * i - s * m * i - p2 * n2 * o + e2 * m * o + s * n2 * f - e2 * a * f) * S3, t2[15] = (s * h * i - c * a * i + c * n2 * o - e2 * h * o - s * n2 * u2 + e2 * a * u2) * S3, this;
    }
    scale(t2) {
      const e2 = this.elements, n2 = t2.x, i = t2.y, r = t2.z;
      return e2[0] *= n2, e2[4] *= i, e2[8] *= r, e2[1] *= n2, e2[5] *= i, e2[9] *= r, e2[2] *= n2, e2[6] *= i, e2[10] *= r, e2[3] *= n2, e2[7] *= i, e2[11] *= r, this;
    }
    getMaxScaleOnAxis() {
      const t2 = this.elements, e2 = t2[0] * t2[0] + t2[1] * t2[1] + t2[2] * t2[2], n2 = t2[4] * t2[4] + t2[5] * t2[5] + t2[6] * t2[6], i = t2[8] * t2[8] + t2[9] * t2[9] + t2[10] * t2[10];
      return Math.sqrt(Math.max(e2, n2, i));
    }
    makeTranslation(t2, e2, n2) {
      return t2.isVector3 ? this.set(1, 0, 0, t2.x, 0, 1, 0, t2.y, 0, 0, 1, t2.z, 0, 0, 0, 1) : this.set(1, 0, 0, t2, 0, 1, 0, e2, 0, 0, 1, n2, 0, 0, 0, 1), this;
    }
    makeRotationX(t2) {
      const e2 = Math.cos(t2), n2 = Math.sin(t2);
      return this.set(1, 0, 0, 0, 0, e2, -n2, 0, 0, n2, e2, 0, 0, 0, 0, 1), this;
    }
    makeRotationY(t2) {
      const e2 = Math.cos(t2), n2 = Math.sin(t2);
      return this.set(e2, 0, n2, 0, 0, 1, 0, 0, -n2, 0, e2, 0, 0, 0, 0, 1), this;
    }
    makeRotationZ(t2) {
      const e2 = Math.cos(t2), n2 = Math.sin(t2);
      return this.set(e2, -n2, 0, 0, n2, e2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    makeRotationAxis(t2, e2) {
      const n2 = Math.cos(e2), i = Math.sin(e2), r = 1 - n2, s = t2.x, a = t2.y, o = t2.z, l = r * s, c = r * a;
      return this.set(l * s + n2, l * a - i * o, l * o + i * a, 0, l * a + i * o, c * a + n2, c * o - i * s, 0, l * o - i * a, c * o + i * s, r * o * o + n2, 0, 0, 0, 0, 1), this;
    }
    makeScale(t2, e2, n2) {
      return this.set(t2, 0, 0, 0, 0, e2, 0, 0, 0, 0, n2, 0, 0, 0, 0, 1), this;
    }
    makeShear(t2, e2, n2, i, r, s) {
      return this.set(1, n2, r, 0, t2, 1, s, 0, e2, i, 1, 0, 0, 0, 0, 1), this;
    }
    compose(t2, e2, n2) {
      const i = this.elements, r = e2._x, s = e2._y, a = e2._z, o = e2._w, l = r + r, c = s + s, h = a + a, u2 = r * l, d2 = r * c, p2 = r * h, m = s * c, f = s * h, g2 = a * h, v = o * l, _ = o * c, x = o * h, y2 = n2.x, M3 = n2.y, S3 = n2.z;
      return i[0] = (1 - (m + g2)) * y2, i[1] = (d2 + x) * y2, i[2] = (p2 - _) * y2, i[3] = 0, i[4] = (d2 - x) * M3, i[5] = (1 - (u2 + g2)) * M3, i[6] = (f + v) * M3, i[7] = 0, i[8] = (p2 + _) * S3, i[9] = (f - v) * S3, i[10] = (1 - (u2 + m)) * S3, i[11] = 0, i[12] = t2.x, i[13] = t2.y, i[14] = t2.z, i[15] = 1, this;
    }
    decompose(t2, e2, n2) {
      const i = this.elements;
      let r = ar.set(i[0], i[1], i[2]).length();
      const s = ar.set(i[4], i[5], i[6]).length(), a = ar.set(i[8], i[9], i[10]).length();
      this.determinant() < 0 && (r = -r), t2.x = i[12], t2.y = i[13], t2.z = i[14], or.copy(this);
      const o = 1 / r, l = 1 / s, c = 1 / a;
      return or.elements[0] *= o, or.elements[1] *= o, or.elements[2] *= o, or.elements[4] *= l, or.elements[5] *= l, or.elements[6] *= l, or.elements[8] *= c, or.elements[9] *= c, or.elements[10] *= c, e2.setFromRotationMatrix(or), n2.x = r, n2.y = s, n2.z = a, this;
    }
    makePerspective(t2, e2, n2, i, r, s, a = 2e3) {
      const o = this.elements, l = 2 * r / (e2 - t2), c = 2 * r / (n2 - i), h = (e2 + t2) / (e2 - t2), u2 = (n2 + i) / (n2 - i);
      let d2, p2;
      if (a === On) d2 = -(s + r) / (s - r), p2 = -2 * s * r / (s - r);
      else {
        if (a !== Fn) throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
        d2 = -s / (s - r), p2 = -s * r / (s - r);
      }
      return o[0] = l, o[4] = 0, o[8] = h, o[12] = 0, o[1] = 0, o[5] = c, o[9] = u2, o[13] = 0, o[2] = 0, o[6] = 0, o[10] = d2, o[14] = p2, o[3] = 0, o[7] = 0, o[11] = -1, o[15] = 0, this;
    }
    makeOrthographic(t2, e2, n2, i, r, s, a = 2e3) {
      const o = this.elements, l = 1 / (e2 - t2), c = 1 / (n2 - i), h = 1 / (s - r), u2 = (e2 + t2) * l, d2 = (n2 + i) * c;
      let p2, m;
      if (a === On) p2 = (s + r) * h, m = -2 * h;
      else {
        if (a !== Fn) throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
        p2 = r * h, m = -1 * h;
      }
      return o[0] = 2 * l, o[4] = 0, o[8] = 0, o[12] = -u2, o[1] = 0, o[5] = 2 * c, o[9] = 0, o[13] = -d2, o[2] = 0, o[6] = 0, o[10] = m, o[14] = -p2, o[3] = 0, o[7] = 0, o[11] = 0, o[15] = 1, this;
    }
    equals(t2) {
      const e2 = this.elements, n2 = t2.elements;
      for (let t3 = 0; t3 < 16; t3++) if (e2[t3] !== n2[t3]) return false;
      return true;
    }
    fromArray(t2, e2 = 0) {
      for (let n2 = 0; n2 < 16; n2++) this.elements[n2] = t2[n2 + e2];
      return this;
    }
    toArray(t2 = [], e2 = 0) {
      const n2 = this.elements;
      return t2[e2] = n2[0], t2[e2 + 1] = n2[1], t2[e2 + 2] = n2[2], t2[e2 + 3] = n2[3], t2[e2 + 4] = n2[4], t2[e2 + 5] = n2[5], t2[e2 + 6] = n2[6], t2[e2 + 7] = n2[7], t2[e2 + 8] = n2[8], t2[e2 + 9] = n2[9], t2[e2 + 10] = n2[10], t2[e2 + 11] = n2[11], t2[e2 + 12] = n2[12], t2[e2 + 13] = n2[13], t2[e2 + 14] = n2[14], t2[e2 + 15] = n2[15], t2;
    }
  };
  var ar = new Ci();
  var or = new sr();
  var lr = new Ci(0, 0, 0);
  var cr = new Ci(1, 1, 1);
  var hr = new Ci();
  var ur = new Ci();
  var dr = new Ci();
  var pr = new sr();
  var mr = new Ri();
  var fr = class _fr {
    constructor(t2 = 0, e2 = 0, n2 = 0, i = _fr.DEFAULT_ORDER) {
      this.isEuler = true, this._x = t2, this._y = e2, this._z = n2, this._order = i;
    }
    get x() {
      return this._x;
    }
    set x(t2) {
      this._x = t2, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(t2) {
      this._y = t2, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(t2) {
      this._z = t2, this._onChangeCallback();
    }
    get order() {
      return this._order;
    }
    set order(t2) {
      this._order = t2, this._onChangeCallback();
    }
    set(t2, e2, n2, i = this._order) {
      return this._x = t2, this._y = e2, this._z = n2, this._order = i, this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(t2) {
      return this._x = t2._x, this._y = t2._y, this._z = t2._z, this._order = t2._order, this._onChangeCallback(), this;
    }
    setFromRotationMatrix(t2, e2 = this._order, n2 = true) {
      const i = t2.elements, r = i[0], s = i[4], a = i[8], o = i[1], l = i[5], c = i[9], h = i[2], u2 = i[6], d2 = i[10];
      switch (e2) {
        case "XYZ":
          this._y = Math.asin(Wn(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-c, d2), this._z = Math.atan2(-s, r)) : (this._x = Math.atan2(u2, l), this._z = 0);
          break;
        case "YXZ":
          this._x = Math.asin(-Wn(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._y = Math.atan2(a, d2), this._z = Math.atan2(o, l)) : (this._y = Math.atan2(-h, r), this._z = 0);
          break;
        case "ZXY":
          this._x = Math.asin(Wn(u2, -1, 1)), Math.abs(u2) < 0.9999999 ? (this._y = Math.atan2(-h, d2), this._z = Math.atan2(-s, l)) : (this._y = 0, this._z = Math.atan2(o, r));
          break;
        case "ZYX":
          this._y = Math.asin(-Wn(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._x = Math.atan2(u2, d2), this._z = Math.atan2(o, r)) : (this._x = 0, this._z = Math.atan2(-s, l));
          break;
        case "YZX":
          this._z = Math.asin(Wn(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-c, l), this._y = Math.atan2(-h, r)) : (this._x = 0, this._y = Math.atan2(a, d2));
          break;
        case "XZY":
          this._z = Math.asin(-Wn(s, -1, 1)), Math.abs(s) < 0.9999999 ? (this._x = Math.atan2(u2, l), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-c, d2), this._y = 0);
          break;
        default:
          console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e2);
      }
      return this._order = e2, true === n2 && this._onChangeCallback(), this;
    }
    setFromQuaternion(t2, e2, n2) {
      return pr.makeRotationFromQuaternion(t2), this.setFromRotationMatrix(pr, e2, n2);
    }
    setFromVector3(t2, e2 = this._order) {
      return this.set(t2.x, t2.y, t2.z, e2);
    }
    reorder(t2) {
      return mr.setFromEuler(this), this.setFromQuaternion(mr, t2);
    }
    equals(t2) {
      return t2._x === this._x && t2._y === this._y && t2._z === this._z && t2._order === this._order;
    }
    fromArray(t2) {
      return this._x = t2[0], this._y = t2[1], this._z = t2[2], void 0 !== t2[3] && (this._order = t2[3]), this._onChangeCallback(), this;
    }
    toArray(t2 = [], e2 = 0) {
      return t2[e2] = this._x, t2[e2 + 1] = this._y, t2[e2 + 2] = this._z, t2[e2 + 3] = this._order, t2;
    }
    _onChange(t2) {
      return this._onChangeCallback = t2, this;
    }
    _onChangeCallback() {
    }
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._order;
    }
  };
  fr.DEFAULT_ORDER = "XYZ";
  var gr = class {
    constructor() {
      this.mask = 1;
    }
    set(t2) {
      this.mask = 1 << t2 >>> 0;
    }
    enable(t2) {
      this.mask |= 1 << t2;
    }
    enableAll() {
      this.mask = -1;
    }
    toggle(t2) {
      this.mask ^= 1 << t2;
    }
    disable(t2) {
      this.mask &= ~(1 << t2);
    }
    disableAll() {
      this.mask = 0;
    }
    test(t2) {
      return !!(this.mask & t2.mask);
    }
    isEnabled(t2) {
      return !!(this.mask & 1 << t2);
    }
  };
  var vr = 0;
  var _r = new Ci();
  var xr = new Ri();
  var yr = new sr();
  var Mr = new Ci();
  var Sr = new Ci();
  var br = new Ci();
  var Tr = new Ri();
  var wr = new Ci(1, 0, 0);
  var Er = new Ci(0, 1, 0);
  var Ar = new Ci(0, 0, 1);
  var Rr = { type: "added" };
  var Cr = { type: "removed" };
  var Ir = { type: "childadded", child: null };
  var Pr = { type: "childremoved", child: null };
  var Lr = class _Lr extends Bn {
    constructor() {
      super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: vr++ }), this.uuid = Gn(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = _Lr.DEFAULT_UP.clone();
      const t2 = new Ci(), e2 = new fr(), n2 = new Ri(), i = new Ci(1, 1, 1);
      e2._onChange((function() {
        n2.setFromEuler(e2, false);
      })), n2._onChange((function() {
        e2.setFromQuaternion(n2, void 0, false);
      })), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: t2 }, rotation: { configurable: true, enumerable: true, value: e2 }, quaternion: { configurable: true, enumerable: true, value: n2 }, scale: { configurable: true, enumerable: true, value: i }, modelViewMatrix: { value: new sr() }, normalMatrix: { value: new Kn() } }), this.matrix = new sr(), this.matrixWorld = new sr(), this.matrixAutoUpdate = _Lr.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = _Lr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false, this.layers = new gr(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.userData = {};
    }
    onBeforeShadow() {
    }
    onAfterShadow() {
    }
    onBeforeRender() {
    }
    onAfterRender() {
    }
    applyMatrix4(t2) {
      this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t2), this.matrix.decompose(this.position, this.quaternion, this.scale);
    }
    applyQuaternion(t2) {
      return this.quaternion.premultiply(t2), this;
    }
    setRotationFromAxisAngle(t2, e2) {
      this.quaternion.setFromAxisAngle(t2, e2);
    }
    setRotationFromEuler(t2) {
      this.quaternion.setFromEuler(t2, true);
    }
    setRotationFromMatrix(t2) {
      this.quaternion.setFromRotationMatrix(t2);
    }
    setRotationFromQuaternion(t2) {
      this.quaternion.copy(t2);
    }
    rotateOnAxis(t2, e2) {
      return xr.setFromAxisAngle(t2, e2), this.quaternion.multiply(xr), this;
    }
    rotateOnWorldAxis(t2, e2) {
      return xr.setFromAxisAngle(t2, e2), this.quaternion.premultiply(xr), this;
    }
    rotateX(t2) {
      return this.rotateOnAxis(wr, t2);
    }
    rotateY(t2) {
      return this.rotateOnAxis(Er, t2);
    }
    rotateZ(t2) {
      return this.rotateOnAxis(Ar, t2);
    }
    translateOnAxis(t2, e2) {
      return _r.copy(t2).applyQuaternion(this.quaternion), this.position.add(_r.multiplyScalar(e2)), this;
    }
    translateX(t2) {
      return this.translateOnAxis(wr, t2);
    }
    translateY(t2) {
      return this.translateOnAxis(Er, t2);
    }
    translateZ(t2) {
      return this.translateOnAxis(Ar, t2);
    }
    localToWorld(t2) {
      return this.updateWorldMatrix(true, false), t2.applyMatrix4(this.matrixWorld);
    }
    worldToLocal(t2) {
      return this.updateWorldMatrix(true, false), t2.applyMatrix4(yr.copy(this.matrixWorld).invert());
    }
    lookAt(t2, e2, n2) {
      t2.isVector3 ? Mr.copy(t2) : Mr.set(t2, e2, n2);
      const i = this.parent;
      this.updateWorldMatrix(true, false), Sr.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? yr.lookAt(Sr, Mr, this.up) : yr.lookAt(Mr, Sr, this.up), this.quaternion.setFromRotationMatrix(yr), i && (yr.extractRotation(i.matrixWorld), xr.setFromRotationMatrix(yr), this.quaternion.premultiply(xr.invert()));
    }
    add(t2) {
      if (arguments.length > 1) {
        for (let t3 = 0; t3 < arguments.length; t3++) this.add(arguments[t3]);
        return this;
      }
      return t2 === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t2), this) : (t2 && t2.isObject3D ? (t2.removeFromParent(), t2.parent = this, this.children.push(t2), t2.dispatchEvent(Rr), Ir.child = t2, this.dispatchEvent(Ir), Ir.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t2), this);
    }
    remove(t2) {
      if (arguments.length > 1) {
        for (let t3 = 0; t3 < arguments.length; t3++) this.remove(arguments[t3]);
        return this;
      }
      const e2 = this.children.indexOf(t2);
      return -1 !== e2 && (t2.parent = null, this.children.splice(e2, 1), t2.dispatchEvent(Cr), Pr.child = t2, this.dispatchEvent(Pr), Pr.child = null), this;
    }
    removeFromParent() {
      const t2 = this.parent;
      return null !== t2 && t2.remove(this), this;
    }
    clear() {
      return this.remove(...this.children);
    }
    attach(t2) {
      return this.updateWorldMatrix(true, false), yr.copy(this.matrixWorld).invert(), null !== t2.parent && (t2.parent.updateWorldMatrix(true, false), yr.multiply(t2.parent.matrixWorld)), t2.applyMatrix4(yr), t2.removeFromParent(), t2.parent = this, this.children.push(t2), t2.updateWorldMatrix(false, true), t2.dispatchEvent(Rr), Ir.child = t2, this.dispatchEvent(Ir), Ir.child = null, this;
    }
    getObjectById(t2) {
      return this.getObjectByProperty("id", t2);
    }
    getObjectByName(t2) {
      return this.getObjectByProperty("name", t2);
    }
    getObjectByProperty(t2, e2) {
      if (this[t2] === e2) return this;
      for (let n2 = 0, i = this.children.length; n2 < i; n2++) {
        const i2 = this.children[n2].getObjectByProperty(t2, e2);
        if (void 0 !== i2) return i2;
      }
    }
    getObjectsByProperty(t2, e2, n2 = []) {
      this[t2] === e2 && n2.push(this);
      const i = this.children;
      for (let r = 0, s = i.length; r < s; r++) i[r].getObjectsByProperty(t2, e2, n2);
      return n2;
    }
    getWorldPosition(t2) {
      return this.updateWorldMatrix(true, false), t2.setFromMatrixPosition(this.matrixWorld);
    }
    getWorldQuaternion(t2) {
      return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Sr, t2, br), t2;
    }
    getWorldScale(t2) {
      return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Sr, Tr, t2), t2;
    }
    getWorldDirection(t2) {
      this.updateWorldMatrix(true, false);
      const e2 = this.matrixWorld.elements;
      return t2.set(e2[8], e2[9], e2[10]).normalize();
    }
    raycast() {
    }
    traverse(t2) {
      t2(this);
      const e2 = this.children;
      for (let n2 = 0, i = e2.length; n2 < i; n2++) e2[n2].traverse(t2);
    }
    traverseVisible(t2) {
      if (false === this.visible) return;
      t2(this);
      const e2 = this.children;
      for (let n2 = 0, i = e2.length; n2 < i; n2++) e2[n2].traverseVisible(t2);
    }
    traverseAncestors(t2) {
      const e2 = this.parent;
      null !== e2 && (t2(e2), e2.traverseAncestors(t2));
    }
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = true;
    }
    updateMatrixWorld(t2) {
      this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t2) && (true === this.matrixWorldAutoUpdate && (null === this.parent ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, t2 = true);
      const e2 = this.children;
      for (let n2 = 0, i = e2.length; n2 < i; n2++) {
        e2[n2].updateMatrixWorld(t2);
      }
    }
    updateWorldMatrix(t2, e2) {
      const n2 = this.parent;
      if (true === t2 && null !== n2 && n2.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), true === this.matrixWorldAutoUpdate && (null === this.parent ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), true === e2) {
        const t3 = this.children;
        for (let e3 = 0, n3 = t3.length; e3 < n3; e3++) {
          t3[e3].updateWorldMatrix(false, true);
        }
      }
    }
    toJSON(t2) {
      const e2 = void 0 === t2 || "string" == typeof t2, n2 = {};
      e2 && (t2 = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n2.metadata = { version: 4.6, type: "Object", generator: "Object3D.toJSON" });
      const i = {};
      function r(e3, n3) {
        return void 0 === e3[n3.uuid] && (e3[n3.uuid] = n3.toJSON(t2)), n3.uuid;
      }
      if (i.uuid = this.uuid, i.type = this.type, "" !== this.name && (i.name = this.name), true === this.castShadow && (i.castShadow = true), true === this.receiveShadow && (i.receiveShadow = true), false === this.visible && (i.visible = false), false === this.frustumCulled && (i.frustumCulled = false), 0 !== this.renderOrder && (i.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(), false === this.matrixAutoUpdate && (i.matrixAutoUpdate = false), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), null !== this.instanceColor && (i.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled, i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, i.visibility = this._visibility, i.active = this._active, i.bounds = this._bounds.map(((t3) => ({ boxInitialized: t3.boxInitialized, boxMin: t3.box.min.toArray(), boxMax: t3.box.max.toArray(), sphereInitialized: t3.sphereInitialized, sphereRadius: t3.sphere.radius, sphereCenter: t3.sphere.center.toArray() }))), i.maxInstanceCount = this._maxInstanceCount, i.maxVertexCount = this._maxVertexCount, i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, i.geometryCount = this._geometryCount, i.matricesTexture = this._matricesTexture.toJSON(t2), null !== this._colorsTexture && (i.colorsTexture = this._colorsTexture.toJSON(t2)), null !== this.boundingSphere && (i.boundingSphere = { center: i.boundingSphere.center.toArray(), radius: i.boundingSphere.radius }), null !== this.boundingBox && (i.boundingBox = { min: i.boundingBox.min.toArray(), max: i.boundingBox.max.toArray() })), this.isScene) this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(t2).uuid)), this.environment && this.environment.isTexture && true !== this.environment.isRenderTargetTexture && (i.environment = this.environment.toJSON(t2).uuid);
      else if (this.isMesh || this.isLine || this.isPoints) {
        i.geometry = r(t2.geometries, this.geometry);
        const e3 = this.geometry.parameters;
        if (void 0 !== e3 && void 0 !== e3.shapes) {
          const n3 = e3.shapes;
          if (Array.isArray(n3)) for (let e4 = 0, i2 = n3.length; e4 < i2; e4++) {
            const i3 = n3[e4];
            r(t2.shapes, i3);
          }
          else r(t2.shapes, n3);
        }
      }
      if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), void 0 !== this.skeleton && (r(t2.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), void 0 !== this.material) if (Array.isArray(this.material)) {
        const e3 = [];
        for (let n3 = 0, i2 = this.material.length; n3 < i2; n3++) e3.push(r(t2.materials, this.material[n3]));
        i.material = e3;
      } else i.material = r(t2.materials, this.material);
      if (this.children.length > 0) {
        i.children = [];
        for (let e3 = 0; e3 < this.children.length; e3++) i.children.push(this.children[e3].toJSON(t2).object);
      }
      if (this.animations.length > 0) {
        i.animations = [];
        for (let e3 = 0; e3 < this.animations.length; e3++) {
          const n3 = this.animations[e3];
          i.animations.push(r(t2.animations, n3));
        }
      }
      if (e2) {
        const e3 = s(t2.geometries), i2 = s(t2.materials), r2 = s(t2.textures), a = s(t2.images), o = s(t2.shapes), l = s(t2.skeletons), c = s(t2.animations), h = s(t2.nodes);
        e3.length > 0 && (n2.geometries = e3), i2.length > 0 && (n2.materials = i2), r2.length > 0 && (n2.textures = r2), a.length > 0 && (n2.images = a), o.length > 0 && (n2.shapes = o), l.length > 0 && (n2.skeletons = l), c.length > 0 && (n2.animations = c), h.length > 0 && (n2.nodes = h);
      }
      return n2.object = i, n2;
      function s(t3) {
        const e3 = [];
        for (const n3 in t3) {
          const i2 = t3[n3];
          delete i2.metadata, e3.push(i2);
        }
        return e3;
      }
    }
    clone(t2) {
      return new this.constructor().copy(this, t2);
    }
    copy(t2, e2 = true) {
      if (this.name = t2.name, this.up.copy(t2.up), this.position.copy(t2.position), this.rotation.order = t2.rotation.order, this.quaternion.copy(t2.quaternion), this.scale.copy(t2.scale), this.matrix.copy(t2.matrix), this.matrixWorld.copy(t2.matrixWorld), this.matrixAutoUpdate = t2.matrixAutoUpdate, this.matrixWorldAutoUpdate = t2.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t2.matrixWorldNeedsUpdate, this.layers.mask = t2.layers.mask, this.visible = t2.visible, this.castShadow = t2.castShadow, this.receiveShadow = t2.receiveShadow, this.frustumCulled = t2.frustumCulled, this.renderOrder = t2.renderOrder, this.animations = t2.animations.slice(), this.userData = JSON.parse(JSON.stringify(t2.userData)), true === e2) for (let e3 = 0; e3 < t2.children.length; e3++) {
        const n2 = t2.children[e3];
        this.add(n2.clone());
      }
      return this;
    }
  };
  Lr.DEFAULT_UP = new Ci(0, 1, 0), Lr.DEFAULT_MATRIX_AUTO_UPDATE = true, Lr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
  var Ur = new Ci();
  var Dr = new Ci();
  var Nr = new Ci();
  var Or = new Ci();
  var Fr = new Ci();
  var Br = new Ci();
  var zr = new Ci();
  var kr = new Ci();
  var Vr = new Ci();
  var Hr = new Ci();
  var Gr = new Mi();
  var Wr = new Mi();
  var Xr = new Mi();
  var jr = class _jr {
    constructor(t2 = new Ci(), e2 = new Ci(), n2 = new Ci()) {
      this.a = t2, this.b = e2, this.c = n2;
    }
    static getNormal(t2, e2, n2, i) {
      i.subVectors(n2, e2), Ur.subVectors(t2, e2), i.cross(Ur);
      const r = i.lengthSq();
      return r > 0 ? i.multiplyScalar(1 / Math.sqrt(r)) : i.set(0, 0, 0);
    }
    static getBarycoord(t2, e2, n2, i, r) {
      Ur.subVectors(i, e2), Dr.subVectors(n2, e2), Nr.subVectors(t2, e2);
      const s = Ur.dot(Ur), a = Ur.dot(Dr), o = Ur.dot(Nr), l = Dr.dot(Dr), c = Dr.dot(Nr), h = s * l - a * a;
      if (0 === h) return r.set(0, 0, 0), null;
      const u2 = 1 / h, d2 = (l * o - a * c) * u2, p2 = (s * c - a * o) * u2;
      return r.set(1 - d2 - p2, p2, d2);
    }
    static containsPoint(t2, e2, n2, i) {
      return null !== this.getBarycoord(t2, e2, n2, i, Or) && (Or.x >= 0 && Or.y >= 0 && Or.x + Or.y <= 1);
    }
    static getInterpolation(t2, e2, n2, i, r, s, a, o) {
      return null === this.getBarycoord(t2, e2, n2, i, Or) ? (o.x = 0, o.y = 0, "z" in o && (o.z = 0), "w" in o && (o.w = 0), null) : (o.setScalar(0), o.addScaledVector(r, Or.x), o.addScaledVector(s, Or.y), o.addScaledVector(a, Or.z), o);
    }
    static getInterpolatedAttribute(t2, e2, n2, i, r, s) {
      return Gr.setScalar(0), Wr.setScalar(0), Xr.setScalar(0), Gr.fromBufferAttribute(t2, e2), Wr.fromBufferAttribute(t2, n2), Xr.fromBufferAttribute(t2, i), s.setScalar(0), s.addScaledVector(Gr, r.x), s.addScaledVector(Wr, r.y), s.addScaledVector(Xr, r.z), s;
    }
    static isFrontFacing(t2, e2, n2, i) {
      return Ur.subVectors(n2, e2), Dr.subVectors(t2, e2), Ur.cross(Dr).dot(i) < 0;
    }
    set(t2, e2, n2) {
      return this.a.copy(t2), this.b.copy(e2), this.c.copy(n2), this;
    }
    setFromPointsAndIndices(t2, e2, n2, i) {
      return this.a.copy(t2[e2]), this.b.copy(t2[n2]), this.c.copy(t2[i]), this;
    }
    setFromAttributeAndIndices(t2, e2, n2, i) {
      return this.a.fromBufferAttribute(t2, e2), this.b.fromBufferAttribute(t2, n2), this.c.fromBufferAttribute(t2, i), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t2) {
      return this.a.copy(t2.a), this.b.copy(t2.b), this.c.copy(t2.c), this;
    }
    getArea() {
      return Ur.subVectors(this.c, this.b), Dr.subVectors(this.a, this.b), 0.5 * Ur.cross(Dr).length();
    }
    getMidpoint(t2) {
      return t2.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
    }
    getNormal(t2) {
      return _jr.getNormal(this.a, this.b, this.c, t2);
    }
    getPlane(t2) {
      return t2.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(t2, e2) {
      return _jr.getBarycoord(t2, this.a, this.b, this.c, e2);
    }
    getInterpolation(t2, e2, n2, i, r) {
      return _jr.getInterpolation(t2, this.a, this.b, this.c, e2, n2, i, r);
    }
    containsPoint(t2) {
      return _jr.containsPoint(t2, this.a, this.b, this.c);
    }
    isFrontFacing(t2) {
      return _jr.isFrontFacing(this.a, this.b, this.c, t2);
    }
    intersectsBox(t2) {
      return t2.intersectsTriangle(this);
    }
    closestPointToPoint(t2, e2) {
      const n2 = this.a, i = this.b, r = this.c;
      let s, a;
      Fr.subVectors(i, n2), Br.subVectors(r, n2), kr.subVectors(t2, n2);
      const o = Fr.dot(kr), l = Br.dot(kr);
      if (o <= 0 && l <= 0) return e2.copy(n2);
      Vr.subVectors(t2, i);
      const c = Fr.dot(Vr), h = Br.dot(Vr);
      if (c >= 0 && h <= c) return e2.copy(i);
      const u2 = o * h - c * l;
      if (u2 <= 0 && o >= 0 && c <= 0) return s = o / (o - c), e2.copy(n2).addScaledVector(Fr, s);
      Hr.subVectors(t2, r);
      const d2 = Fr.dot(Hr), p2 = Br.dot(Hr);
      if (p2 >= 0 && d2 <= p2) return e2.copy(r);
      const m = d2 * l - o * p2;
      if (m <= 0 && l >= 0 && p2 <= 0) return a = l / (l - p2), e2.copy(n2).addScaledVector(Br, a);
      const f = c * p2 - d2 * h;
      if (f <= 0 && h - c >= 0 && d2 - p2 >= 0) return zr.subVectors(r, i), a = (h - c) / (h - c + (d2 - p2)), e2.copy(i).addScaledVector(zr, a);
      const g2 = 1 / (f + m + u2);
      return s = m * g2, a = u2 * g2, e2.copy(n2).addScaledVector(Fr, s).addScaledVector(Br, a);
    }
    equals(t2) {
      return t2.a.equals(this.a) && t2.b.equals(this.b) && t2.c.equals(this.c);
    }
  };
  var qr = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 };
  var Yr = { h: 0, s: 0, l: 0 };
  var Zr = { h: 0, s: 0, l: 0 };
  function Jr(t2, e2, n2) {
    return n2 < 0 && (n2 += 1), n2 > 1 && (n2 -= 1), n2 < 1 / 6 ? t2 + 6 * (e2 - t2) * n2 : n2 < 0.5 ? e2 : n2 < 2 / 3 ? t2 + 6 * (e2 - t2) * (2 / 3 - n2) : t2;
  }
  var Kr = class {
    constructor(t2, e2, n2) {
      return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(t2, e2, n2);
    }
    set(t2, e2, n2) {
      if (void 0 === e2 && void 0 === n2) {
        const e3 = t2;
        e3 && e3.isColor ? this.copy(e3) : "number" == typeof e3 ? this.setHex(e3) : "string" == typeof e3 && this.setStyle(e3);
      } else this.setRGB(t2, e2, n2);
      return this;
    }
    setScalar(t2) {
      return this.r = t2, this.g = t2, this.b = t2, this;
    }
    setHex(t2, e2 = Je) {
      return t2 = Math.floor(t2), this.r = (t2 >> 16 & 255) / 255, this.g = (t2 >> 8 & 255) / 255, this.b = (255 & t2) / 255, ai.toWorkingColorSpace(this, e2), this;
    }
    setRGB(t2, e2, n2, i = ai.workingColorSpace) {
      return this.r = t2, this.g = e2, this.b = n2, ai.toWorkingColorSpace(this, i), this;
    }
    setHSL(t2, e2, n2, i = ai.workingColorSpace) {
      if (t2 = Xn(t2, 1), e2 = Wn(e2, 0, 1), n2 = Wn(n2, 0, 1), 0 === e2) this.r = this.g = this.b = n2;
      else {
        const i2 = n2 <= 0.5 ? n2 * (1 + e2) : n2 + e2 - n2 * e2, r = 2 * n2 - i2;
        this.r = Jr(r, i2, t2 + 1 / 3), this.g = Jr(r, i2, t2), this.b = Jr(r, i2, t2 - 1 / 3);
      }
      return ai.toWorkingColorSpace(this, i), this;
    }
    setStyle(t2, e2 = Je) {
      function n2(e3) {
        void 0 !== e3 && parseFloat(e3) < 1 && console.warn("THREE.Color: Alpha component of " + t2 + " will be ignored.");
      }
      let i;
      if (i = /^(\w+)\(([^\)]*)\)/.exec(t2)) {
        let r;
        const s = i[1], a = i[2];
        switch (s) {
          case "rgb":
          case "rgba":
            if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n2(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, e2);
            if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n2(r[4]), this.setRGB(Math.min(100, parseInt(r[1], 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, e2);
            break;
          case "hsl":
          case "hsla":
            if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n2(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e2);
            break;
          default:
            console.warn("THREE.Color: Unknown color model " + t2);
        }
      } else if (i = /^\#([A-Fa-f\d]+)$/.exec(t2)) {
        const n3 = i[1], r = n3.length;
        if (3 === r) return this.setRGB(parseInt(n3.charAt(0), 16) / 15, parseInt(n3.charAt(1), 16) / 15, parseInt(n3.charAt(2), 16) / 15, e2);
        if (6 === r) return this.setHex(parseInt(n3, 16), e2);
        console.warn("THREE.Color: Invalid hex color " + t2);
      } else if (t2 && t2.length > 0) return this.setColorName(t2, e2);
      return this;
    }
    setColorName(t2, e2 = Je) {
      const n2 = qr[t2.toLowerCase()];
      return void 0 !== n2 ? this.setHex(n2, e2) : console.warn("THREE.Color: Unknown color " + t2), this;
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(t2) {
      return this.r = t2.r, this.g = t2.g, this.b = t2.b, this;
    }
    copySRGBToLinear(t2) {
      return this.r = oi(t2.r), this.g = oi(t2.g), this.b = oi(t2.b), this;
    }
    copyLinearToSRGB(t2) {
      return this.r = li(t2.r), this.g = li(t2.g), this.b = li(t2.b), this;
    }
    convertSRGBToLinear() {
      return this.copySRGBToLinear(this), this;
    }
    convertLinearToSRGB() {
      return this.copyLinearToSRGB(this), this;
    }
    getHex(t2 = Je) {
      return ai.fromWorkingColorSpace($r.copy(this), t2), 65536 * Math.round(Wn(255 * $r.r, 0, 255)) + 256 * Math.round(Wn(255 * $r.g, 0, 255)) + Math.round(Wn(255 * $r.b, 0, 255));
    }
    getHexString(t2 = Je) {
      return ("000000" + this.getHex(t2).toString(16)).slice(-6);
    }
    getHSL(t2, e2 = ai.workingColorSpace) {
      ai.fromWorkingColorSpace($r.copy(this), e2);
      const n2 = $r.r, i = $r.g, r = $r.b, s = Math.max(n2, i, r), a = Math.min(n2, i, r);
      let o, l;
      const c = (a + s) / 2;
      if (a === s) o = 0, l = 0;
      else {
        const t3 = s - a;
        switch (l = c <= 0.5 ? t3 / (s + a) : t3 / (2 - s - a), s) {
          case n2:
            o = (i - r) / t3 + (i < r ? 6 : 0);
            break;
          case i:
            o = (r - n2) / t3 + 2;
            break;
          case r:
            o = (n2 - i) / t3 + 4;
        }
        o /= 6;
      }
      return t2.h = o, t2.s = l, t2.l = c, t2;
    }
    getRGB(t2, e2 = ai.workingColorSpace) {
      return ai.fromWorkingColorSpace($r.copy(this), e2), t2.r = $r.r, t2.g = $r.g, t2.b = $r.b, t2;
    }
    getStyle(t2 = Je) {
      ai.fromWorkingColorSpace($r.copy(this), t2);
      const e2 = $r.r, n2 = $r.g, i = $r.b;
      return t2 !== Je ? `color(${t2} ${e2.toFixed(3)} ${n2.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(255 * e2)},${Math.round(255 * n2)},${Math.round(255 * i)})`;
    }
    offsetHSL(t2, e2, n2) {
      return this.getHSL(Yr), this.setHSL(Yr.h + t2, Yr.s + e2, Yr.l + n2);
    }
    add(t2) {
      return this.r += t2.r, this.g += t2.g, this.b += t2.b, this;
    }
    addColors(t2, e2) {
      return this.r = t2.r + e2.r, this.g = t2.g + e2.g, this.b = t2.b + e2.b, this;
    }
    addScalar(t2) {
      return this.r += t2, this.g += t2, this.b += t2, this;
    }
    sub(t2) {
      return this.r = Math.max(0, this.r - t2.r), this.g = Math.max(0, this.g - t2.g), this.b = Math.max(0, this.b - t2.b), this;
    }
    multiply(t2) {
      return this.r *= t2.r, this.g *= t2.g, this.b *= t2.b, this;
    }
    multiplyScalar(t2) {
      return this.r *= t2, this.g *= t2, this.b *= t2, this;
    }
    lerp(t2, e2) {
      return this.r += (t2.r - this.r) * e2, this.g += (t2.g - this.g) * e2, this.b += (t2.b - this.b) * e2, this;
    }
    lerpColors(t2, e2, n2) {
      return this.r = t2.r + (e2.r - t2.r) * n2, this.g = t2.g + (e2.g - t2.g) * n2, this.b = t2.b + (e2.b - t2.b) * n2, this;
    }
    lerpHSL(t2, e2) {
      this.getHSL(Yr), t2.getHSL(Zr);
      const n2 = jn(Yr.h, Zr.h, e2), i = jn(Yr.s, Zr.s, e2), r = jn(Yr.l, Zr.l, e2);
      return this.setHSL(n2, i, r), this;
    }
    setFromVector3(t2) {
      return this.r = t2.x, this.g = t2.y, this.b = t2.z, this;
    }
    applyMatrix3(t2) {
      const e2 = this.r, n2 = this.g, i = this.b, r = t2.elements;
      return this.r = r[0] * e2 + r[3] * n2 + r[6] * i, this.g = r[1] * e2 + r[4] * n2 + r[7] * i, this.b = r[2] * e2 + r[5] * n2 + r[8] * i, this;
    }
    equals(t2) {
      return t2.r === this.r && t2.g === this.g && t2.b === this.b;
    }
    fromArray(t2, e2 = 0) {
      return this.r = t2[e2], this.g = t2[e2 + 1], this.b = t2[e2 + 2], this;
    }
    toArray(t2 = [], e2 = 0) {
      return t2[e2] = this.r, t2[e2 + 1] = this.g, t2[e2 + 2] = this.b, t2;
    }
    fromBufferAttribute(t2, e2) {
      return this.r = t2.getX(e2), this.g = t2.getY(e2), this.b = t2.getZ(e2), this;
    }
    toJSON() {
      return this.getHex();
    }
    *[Symbol.iterator]() {
      yield this.r, yield this.g, yield this.b;
    }
  };
  var $r = new Kr();
  Kr.NAMES = qr;
  var Qr = 0;
  var ts = class extends Bn {
    static get type() {
      return "Material";
    }
    get type() {
      return this.constructor.type;
    }
    set type(t2) {
    }
    constructor() {
      super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: Qr++ }), this.uuid = Gn(), this.name = "", this.blending = 1, this.side = 0, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = C, this.blendDst = I, this.blendEquation = y, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Kr(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = en, this.stencilZFail = en, this.stencilZPass = en, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
    }
    get alphaTest() {
      return this._alphaTest;
    }
    set alphaTest(t2) {
      this._alphaTest > 0 != t2 > 0 && this.version++, this._alphaTest = t2;
    }
    onBeforeRender() {
    }
    onBeforeCompile() {
    }
    customProgramCacheKey() {
      return this.onBeforeCompile.toString();
    }
    setValues(t2) {
      if (void 0 !== t2) for (const e2 in t2) {
        const n2 = t2[e2];
        if (void 0 === n2) {
          console.warn(`THREE.Material: parameter '${e2}' has value of undefined.`);
          continue;
        }
        const i = this[e2];
        void 0 !== i ? i && i.isColor ? i.set(n2) : i && i.isVector3 && n2 && n2.isVector3 ? i.copy(n2) : this[e2] = n2 : console.warn(`THREE.Material: '${e2}' is not a property of THREE.${this.type}.`);
      }
    }
    toJSON(t2) {
      const e2 = void 0 === t2 || "string" == typeof t2;
      e2 && (t2 = { textures: {}, images: {} });
      const n2 = { metadata: { version: 4.6, type: "Material", generator: "Material.toJSON" } };
      function i(t3) {
        const e3 = [];
        for (const n3 in t3) {
          const i2 = t3[n3];
          delete i2.metadata, e3.push(i2);
        }
        return e3;
      }
      if (n2.uuid = this.uuid, n2.type = this.type, "" !== this.name && (n2.name = this.name), this.color && this.color.isColor && (n2.color = this.color.getHex()), void 0 !== this.roughness && (n2.roughness = this.roughness), void 0 !== this.metalness && (n2.metalness = this.metalness), void 0 !== this.sheen && (n2.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n2.sheenColor = this.sheenColor.getHex()), void 0 !== this.sheenRoughness && (n2.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n2.emissive = this.emissive.getHex()), void 0 !== this.emissiveIntensity && 1 !== this.emissiveIntensity && (n2.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n2.specular = this.specular.getHex()), void 0 !== this.specularIntensity && (n2.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n2.specularColor = this.specularColor.getHex()), void 0 !== this.shininess && (n2.shininess = this.shininess), void 0 !== this.clearcoat && (n2.clearcoat = this.clearcoat), void 0 !== this.clearcoatRoughness && (n2.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n2.clearcoatMap = this.clearcoatMap.toJSON(t2).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n2.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t2).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n2.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t2).uuid, n2.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), void 0 !== this.dispersion && (n2.dispersion = this.dispersion), void 0 !== this.iridescence && (n2.iridescence = this.iridescence), void 0 !== this.iridescenceIOR && (n2.iridescenceIOR = this.iridescenceIOR), void 0 !== this.iridescenceThicknessRange && (n2.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n2.iridescenceMap = this.iridescenceMap.toJSON(t2).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n2.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t2).uuid), void 0 !== this.anisotropy && (n2.anisotropy = this.anisotropy), void 0 !== this.anisotropyRotation && (n2.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n2.anisotropyMap = this.anisotropyMap.toJSON(t2).uuid), this.map && this.map.isTexture && (n2.map = this.map.toJSON(t2).uuid), this.matcap && this.matcap.isTexture && (n2.matcap = this.matcap.toJSON(t2).uuid), this.alphaMap && this.alphaMap.isTexture && (n2.alphaMap = this.alphaMap.toJSON(t2).uuid), this.lightMap && this.lightMap.isTexture && (n2.lightMap = this.lightMap.toJSON(t2).uuid, n2.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n2.aoMap = this.aoMap.toJSON(t2).uuid, n2.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n2.bumpMap = this.bumpMap.toJSON(t2).uuid, n2.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n2.normalMap = this.normalMap.toJSON(t2).uuid, n2.normalMapType = this.normalMapType, n2.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n2.displacementMap = this.displacementMap.toJSON(t2).uuid, n2.displacementScale = this.displacementScale, n2.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n2.roughnessMap = this.roughnessMap.toJSON(t2).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n2.metalnessMap = this.metalnessMap.toJSON(t2).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n2.emissiveMap = this.emissiveMap.toJSON(t2).uuid), this.specularMap && this.specularMap.isTexture && (n2.specularMap = this.specularMap.toJSON(t2).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n2.specularIntensityMap = this.specularIntensityMap.toJSON(t2).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n2.specularColorMap = this.specularColorMap.toJSON(t2).uuid), this.envMap && this.envMap.isTexture && (n2.envMap = this.envMap.toJSON(t2).uuid, void 0 !== this.combine && (n2.combine = this.combine)), void 0 !== this.envMapRotation && (n2.envMapRotation = this.envMapRotation.toArray()), void 0 !== this.envMapIntensity && (n2.envMapIntensity = this.envMapIntensity), void 0 !== this.reflectivity && (n2.reflectivity = this.reflectivity), void 0 !== this.refractionRatio && (n2.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n2.gradientMap = this.gradientMap.toJSON(t2).uuid), void 0 !== this.transmission && (n2.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n2.transmissionMap = this.transmissionMap.toJSON(t2).uuid), void 0 !== this.thickness && (n2.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n2.thicknessMap = this.thicknessMap.toJSON(t2).uuid), void 0 !== this.attenuationDistance && this.attenuationDistance !== 1 / 0 && (n2.attenuationDistance = this.attenuationDistance), void 0 !== this.attenuationColor && (n2.attenuationColor = this.attenuationColor.getHex()), void 0 !== this.size && (n2.size = this.size), null !== this.shadowSide && (n2.shadowSide = this.shadowSide), void 0 !== this.sizeAttenuation && (n2.sizeAttenuation = this.sizeAttenuation), 1 !== this.blending && (n2.blending = this.blending), 0 !== this.side && (n2.side = this.side), true === this.vertexColors && (n2.vertexColors = true), this.opacity < 1 && (n2.opacity = this.opacity), true === this.transparent && (n2.transparent = true), this.blendSrc !== C && (n2.blendSrc = this.blendSrc), this.blendDst !== I && (n2.blendDst = this.blendDst), this.blendEquation !== y && (n2.blendEquation = this.blendEquation), null !== this.blendSrcAlpha && (n2.blendSrcAlpha = this.blendSrcAlpha), null !== this.blendDstAlpha && (n2.blendDstAlpha = this.blendDstAlpha), null !== this.blendEquationAlpha && (n2.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n2.blendColor = this.blendColor.getHex()), 0 !== this.blendAlpha && (n2.blendAlpha = this.blendAlpha), 3 !== this.depthFunc && (n2.depthFunc = this.depthFunc), false === this.depthTest && (n2.depthTest = this.depthTest), false === this.depthWrite && (n2.depthWrite = this.depthWrite), false === this.colorWrite && (n2.colorWrite = this.colorWrite), 255 !== this.stencilWriteMask && (n2.stencilWriteMask = this.stencilWriteMask), 519 !== this.stencilFunc && (n2.stencilFunc = this.stencilFunc), 0 !== this.stencilRef && (n2.stencilRef = this.stencilRef), 255 !== this.stencilFuncMask && (n2.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== en && (n2.stencilFail = this.stencilFail), this.stencilZFail !== en && (n2.stencilZFail = this.stencilZFail), this.stencilZPass !== en && (n2.stencilZPass = this.stencilZPass), true === this.stencilWrite && (n2.stencilWrite = this.stencilWrite), void 0 !== this.rotation && 0 !== this.rotation && (n2.rotation = this.rotation), true === this.polygonOffset && (n2.polygonOffset = true), 0 !== this.polygonOffsetFactor && (n2.polygonOffsetFactor = this.polygonOffsetFactor), 0 !== this.polygonOffsetUnits && (n2.polygonOffsetUnits = this.polygonOffsetUnits), void 0 !== this.linewidth && 1 !== this.linewidth && (n2.linewidth = this.linewidth), void 0 !== this.dashSize && (n2.dashSize = this.dashSize), void 0 !== this.gapSize && (n2.gapSize = this.gapSize), void 0 !== this.scale && (n2.scale = this.scale), true === this.dithering && (n2.dithering = true), this.alphaTest > 0 && (n2.alphaTest = this.alphaTest), true === this.alphaHash && (n2.alphaHash = true), true === this.alphaToCoverage && (n2.alphaToCoverage = true), true === this.premultipliedAlpha && (n2.premultipliedAlpha = true), true === this.forceSinglePass && (n2.forceSinglePass = true), true === this.wireframe && (n2.wireframe = true), this.wireframeLinewidth > 1 && (n2.wireframeLinewidth = this.wireframeLinewidth), "round" !== this.wireframeLinecap && (n2.wireframeLinecap = this.wireframeLinecap), "round" !== this.wireframeLinejoin && (n2.wireframeLinejoin = this.wireframeLinejoin), true === this.flatShading && (n2.flatShading = true), false === this.visible && (n2.visible = false), false === this.toneMapped && (n2.toneMapped = false), false === this.fog && (n2.fog = false), Object.keys(this.userData).length > 0 && (n2.userData = this.userData), e2) {
        const e3 = i(t2.textures), r = i(t2.images);
        e3.length > 0 && (n2.textures = e3), r.length > 0 && (n2.images = r);
      }
      return n2;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t2) {
      this.name = t2.name, this.blending = t2.blending, this.side = t2.side, this.vertexColors = t2.vertexColors, this.opacity = t2.opacity, this.transparent = t2.transparent, this.blendSrc = t2.blendSrc, this.blendDst = t2.blendDst, this.blendEquation = t2.blendEquation, this.blendSrcAlpha = t2.blendSrcAlpha, this.blendDstAlpha = t2.blendDstAlpha, this.blendEquationAlpha = t2.blendEquationAlpha, this.blendColor.copy(t2.blendColor), this.blendAlpha = t2.blendAlpha, this.depthFunc = t2.depthFunc, this.depthTest = t2.depthTest, this.depthWrite = t2.depthWrite, this.stencilWriteMask = t2.stencilWriteMask, this.stencilFunc = t2.stencilFunc, this.stencilRef = t2.stencilRef, this.stencilFuncMask = t2.stencilFuncMask, this.stencilFail = t2.stencilFail, this.stencilZFail = t2.stencilZFail, this.stencilZPass = t2.stencilZPass, this.stencilWrite = t2.stencilWrite;
      const e2 = t2.clippingPlanes;
      let n2 = null;
      if (null !== e2) {
        const t3 = e2.length;
        n2 = new Array(t3);
        for (let i = 0; i !== t3; ++i) n2[i] = e2[i].clone();
      }
      return this.clippingPlanes = n2, this.clipIntersection = t2.clipIntersection, this.clipShadows = t2.clipShadows, this.shadowSide = t2.shadowSide, this.colorWrite = t2.colorWrite, this.precision = t2.precision, this.polygonOffset = t2.polygonOffset, this.polygonOffsetFactor = t2.polygonOffsetFactor, this.polygonOffsetUnits = t2.polygonOffsetUnits, this.dithering = t2.dithering, this.alphaTest = t2.alphaTest, this.alphaHash = t2.alphaHash, this.alphaToCoverage = t2.alphaToCoverage, this.premultipliedAlpha = t2.premultipliedAlpha, this.forceSinglePass = t2.forceSinglePass, this.visible = t2.visible, this.toneMapped = t2.toneMapped, this.userData = JSON.parse(JSON.stringify(t2.userData)), this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    set needsUpdate(t2) {
      true === t2 && this.version++;
    }
    onBuild() {
      console.warn("Material: onBuild() has been removed.");
    }
  };
  var es = class extends ts {
    static get type() {
      return "MeshBasicMaterial";
    }
    constructor(t2) {
      super(), this.isMeshBasicMaterial = true, this.color = new Kr(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new fr(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(t2);
    }
    copy(t2) {
      return super.copy(t2), this.color.copy(t2.color), this.map = t2.map, this.lightMap = t2.lightMap, this.lightMapIntensity = t2.lightMapIntensity, this.aoMap = t2.aoMap, this.aoMapIntensity = t2.aoMapIntensity, this.specularMap = t2.specularMap, this.alphaMap = t2.alphaMap, this.envMap = t2.envMap, this.envMapRotation.copy(t2.envMapRotation), this.combine = t2.combine, this.reflectivity = t2.reflectivity, this.refractionRatio = t2.refractionRatio, this.wireframe = t2.wireframe, this.wireframeLinewidth = t2.wireframeLinewidth, this.wireframeLinecap = t2.wireframeLinecap, this.wireframeLinejoin = t2.wireframeLinejoin, this.fog = t2.fog, this;
    }
  };
  var ns = is();
  function is() {
    const t2 = new ArrayBuffer(4), e2 = new Float32Array(t2), n2 = new Uint32Array(t2), i = new Uint32Array(512), r = new Uint32Array(512);
    for (let t3 = 0; t3 < 256; ++t3) {
      const e3 = t3 - 127;
      e3 < -27 ? (i[t3] = 0, i[256 | t3] = 32768, r[t3] = 24, r[256 | t3] = 24) : e3 < -14 ? (i[t3] = 1024 >> -e3 - 14, i[256 | t3] = 1024 >> -e3 - 14 | 32768, r[t3] = -e3 - 1, r[256 | t3] = -e3 - 1) : e3 <= 15 ? (i[t3] = e3 + 15 << 10, i[256 | t3] = e3 + 15 << 10 | 32768, r[t3] = 13, r[256 | t3] = 13) : e3 < 128 ? (i[t3] = 31744, i[256 | t3] = 64512, r[t3] = 24, r[256 | t3] = 24) : (i[t3] = 31744, i[256 | t3] = 64512, r[t3] = 13, r[256 | t3] = 13);
    }
    const s = new Uint32Array(2048), a = new Uint32Array(64), o = new Uint32Array(64);
    for (let t3 = 1; t3 < 1024; ++t3) {
      let e3 = t3 << 13, n3 = 0;
      for (; !(8388608 & e3); ) e3 <<= 1, n3 -= 8388608;
      e3 &= -8388609, n3 += 947912704, s[t3] = e3 | n3;
    }
    for (let t3 = 1024; t3 < 2048; ++t3) s[t3] = 939524096 + (t3 - 1024 << 13);
    for (let t3 = 1; t3 < 31; ++t3) a[t3] = t3 << 23;
    a[31] = 1199570944, a[32] = 2147483648;
    for (let t3 = 33; t3 < 63; ++t3) a[t3] = 2147483648 + (t3 - 32 << 23);
    a[63] = 3347054592;
    for (let t3 = 1; t3 < 64; ++t3) 32 !== t3 && (o[t3] = 1024);
    return { floatView: e2, uint32View: n2, baseTable: i, shiftTable: r, mantissaTable: s, exponentTable: a, offsetTable: o };
  }
  var os = new Ci();
  var ls = new Jn();
  var cs = class {
    constructor(t2, e2, n2 = false) {
      if (Array.isArray(t2)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
      this.isBufferAttribute = true, this.name = "", this.array = t2, this.itemSize = e2, this.count = void 0 !== t2 ? t2.length / e2 : 0, this.normalized = n2, this.usage = wn, this.updateRanges = [], this.gpuType = Lt, this.version = 0;
    }
    onUploadCallback() {
    }
    set needsUpdate(t2) {
      true === t2 && this.version++;
    }
    setUsage(t2) {
      return this.usage = t2, this;
    }
    addUpdateRange(t2, e2) {
      this.updateRanges.push({ start: t2, count: e2 });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(t2) {
      return this.name = t2.name, this.array = new t2.array.constructor(t2.array), this.itemSize = t2.itemSize, this.count = t2.count, this.normalized = t2.normalized, this.usage = t2.usage, this.gpuType = t2.gpuType, this;
    }
    copyAt(t2, e2, n2) {
      t2 *= this.itemSize, n2 *= e2.itemSize;
      for (let i = 0, r = this.itemSize; i < r; i++) this.array[t2 + i] = e2.array[n2 + i];
      return this;
    }
    copyArray(t2) {
      return this.array.set(t2), this;
    }
    applyMatrix3(t2) {
      if (2 === this.itemSize) for (let e2 = 0, n2 = this.count; e2 < n2; e2++) ls.fromBufferAttribute(this, e2), ls.applyMatrix3(t2), this.setXY(e2, ls.x, ls.y);
      else if (3 === this.itemSize) for (let e2 = 0, n2 = this.count; e2 < n2; e2++) os.fromBufferAttribute(this, e2), os.applyMatrix3(t2), this.setXYZ(e2, os.x, os.y, os.z);
      return this;
    }
    applyMatrix4(t2) {
      for (let e2 = 0, n2 = this.count; e2 < n2; e2++) os.fromBufferAttribute(this, e2), os.applyMatrix4(t2), this.setXYZ(e2, os.x, os.y, os.z);
      return this;
    }
    applyNormalMatrix(t2) {
      for (let e2 = 0, n2 = this.count; e2 < n2; e2++) os.fromBufferAttribute(this, e2), os.applyNormalMatrix(t2), this.setXYZ(e2, os.x, os.y, os.z);
      return this;
    }
    transformDirection(t2) {
      for (let e2 = 0, n2 = this.count; e2 < n2; e2++) os.fromBufferAttribute(this, e2), os.transformDirection(t2), this.setXYZ(e2, os.x, os.y, os.z);
      return this;
    }
    set(t2, e2 = 0) {
      return this.array.set(t2, e2), this;
    }
    getComponent(t2, e2) {
      let n2 = this.array[t2 * this.itemSize + e2];
      return this.normalized && (n2 = qn(n2, this.array)), n2;
    }
    setComponent(t2, e2, n2) {
      return this.normalized && (n2 = Yn(n2, this.array)), this.array[t2 * this.itemSize + e2] = n2, this;
    }
    getX(t2) {
      let e2 = this.array[t2 * this.itemSize];
      return this.normalized && (e2 = qn(e2, this.array)), e2;
    }
    setX(t2, e2) {
      return this.normalized && (e2 = Yn(e2, this.array)), this.array[t2 * this.itemSize] = e2, this;
    }
    getY(t2) {
      let e2 = this.array[t2 * this.itemSize + 1];
      return this.normalized && (e2 = qn(e2, this.array)), e2;
    }
    setY(t2, e2) {
      return this.normalized && (e2 = Yn(e2, this.array)), this.array[t2 * this.itemSize + 1] = e2, this;
    }
    getZ(t2) {
      let e2 = this.array[t2 * this.itemSize + 2];
      return this.normalized && (e2 = qn(e2, this.array)), e2;
    }
    setZ(t2, e2) {
      return this.normalized && (e2 = Yn(e2, this.array)), this.array[t2 * this.itemSize + 2] = e2, this;
    }
    getW(t2) {
      let e2 = this.array[t2 * this.itemSize + 3];
      return this.normalized && (e2 = qn(e2, this.array)), e2;
    }
    setW(t2, e2) {
      return this.normalized && (e2 = Yn(e2, this.array)), this.array[t2 * this.itemSize + 3] = e2, this;
    }
    setXY(t2, e2, n2) {
      return t2 *= this.itemSize, this.normalized && (e2 = Yn(e2, this.array), n2 = Yn(n2, this.array)), this.array[t2 + 0] = e2, this.array[t2 + 1] = n2, this;
    }
    setXYZ(t2, e2, n2, i) {
      return t2 *= this.itemSize, this.normalized && (e2 = Yn(e2, this.array), n2 = Yn(n2, this.array), i = Yn(i, this.array)), this.array[t2 + 0] = e2, this.array[t2 + 1] = n2, this.array[t2 + 2] = i, this;
    }
    setXYZW(t2, e2, n2, i, r) {
      return t2 *= this.itemSize, this.normalized && (e2 = Yn(e2, this.array), n2 = Yn(n2, this.array), i = Yn(i, this.array), r = Yn(r, this.array)), this.array[t2 + 0] = e2, this.array[t2 + 1] = n2, this.array[t2 + 2] = i, this.array[t2 + 3] = r, this;
    }
    onUpload(t2) {
      return this.onUploadCallback = t2, this;
    }
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
      const t2 = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
      return "" !== this.name && (t2.name = this.name), this.usage !== wn && (t2.usage = this.usage), t2;
    }
  };
  var ms = class extends cs {
    constructor(t2, e2, n2) {
      super(new Uint16Array(t2), e2, n2);
    }
  };
  var gs = class extends cs {
    constructor(t2, e2, n2) {
      super(new Uint32Array(t2), e2, n2);
    }
  };
  var _s = class extends cs {
    constructor(t2, e2, n2) {
      super(new Float32Array(t2), e2, n2);
    }
  };
  var xs = 0;
  var ys = new sr();
  var Ms = new Lr();
  var Ss = new Ci();
  var bs = new Li();
  var Ts = new Li();
  var ws = new Ci();
  var Es = class _Es extends Bn {
    constructor() {
      super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: xs++ }), this.uuid = Gn(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
    }
    getIndex() {
      return this.index;
    }
    setIndex(t2) {
      return Array.isArray(t2) ? this.index = new (Qn(t2) ? gs : ms)(t2, 1) : this.index = t2, this;
    }
    setIndirect(t2) {
      return this.indirect = t2, this;
    }
    getIndirect() {
      return this.indirect;
    }
    getAttribute(t2) {
      return this.attributes[t2];
    }
    setAttribute(t2, e2) {
      return this.attributes[t2] = e2, this;
    }
    deleteAttribute(t2) {
      return delete this.attributes[t2], this;
    }
    hasAttribute(t2) {
      return void 0 !== this.attributes[t2];
    }
    addGroup(t2, e2, n2 = 0) {
      this.groups.push({ start: t2, count: e2, materialIndex: n2 });
    }
    clearGroups() {
      this.groups = [];
    }
    setDrawRange(t2, e2) {
      this.drawRange.start = t2, this.drawRange.count = e2;
    }
    applyMatrix4(t2) {
      const e2 = this.attributes.position;
      void 0 !== e2 && (e2.applyMatrix4(t2), e2.needsUpdate = true);
      const n2 = this.attributes.normal;
      if (void 0 !== n2) {
        const e3 = new Kn().getNormalMatrix(t2);
        n2.applyNormalMatrix(e3), n2.needsUpdate = true;
      }
      const i = this.attributes.tangent;
      return void 0 !== i && (i.transformDirection(t2), i.needsUpdate = true), null !== this.boundingBox && this.computeBoundingBox(), null !== this.boundingSphere && this.computeBoundingSphere(), this;
    }
    applyQuaternion(t2) {
      return ys.makeRotationFromQuaternion(t2), this.applyMatrix4(ys), this;
    }
    rotateX(t2) {
      return ys.makeRotationX(t2), this.applyMatrix4(ys), this;
    }
    rotateY(t2) {
      return ys.makeRotationY(t2), this.applyMatrix4(ys), this;
    }
    rotateZ(t2) {
      return ys.makeRotationZ(t2), this.applyMatrix4(ys), this;
    }
    translate(t2, e2, n2) {
      return ys.makeTranslation(t2, e2, n2), this.applyMatrix4(ys), this;
    }
    scale(t2, e2, n2) {
      return ys.makeScale(t2, e2, n2), this.applyMatrix4(ys), this;
    }
    lookAt(t2) {
      return Ms.lookAt(t2), Ms.updateMatrix(), this.applyMatrix4(Ms.matrix), this;
    }
    center() {
      return this.computeBoundingBox(), this.boundingBox.getCenter(Ss).negate(), this.translate(Ss.x, Ss.y, Ss.z), this;
    }
    setFromPoints(t2) {
      const e2 = this.getAttribute("position");
      if (void 0 === e2) {
        const e3 = [];
        for (let n2 = 0, i = t2.length; n2 < i; n2++) {
          const i2 = t2[n2];
          e3.push(i2.x, i2.y, i2.z || 0);
        }
        this.setAttribute("position", new _s(e3, 3));
      } else {
        for (let n2 = 0, i = e2.count; n2 < i; n2++) {
          const i2 = t2[n2];
          e2.setXYZ(n2, i2.x, i2.y, i2.z || 0);
        }
        t2.length > e2.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e2.needsUpdate = true;
      }
      return this;
    }
    computeBoundingBox() {
      null === this.boundingBox && (this.boundingBox = new Li());
      const t2 = this.attributes.position, e2 = this.morphAttributes.position;
      if (t2 && t2.isGLBufferAttribute) return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), void this.boundingBox.set(new Ci(-1 / 0, -1 / 0, -1 / 0), new Ci(1 / 0, 1 / 0, 1 / 0));
      if (void 0 !== t2) {
        if (this.boundingBox.setFromBufferAttribute(t2), e2) for (let t3 = 0, n2 = e2.length; t3 < n2; t3++) {
          const n3 = e2[t3];
          bs.setFromBufferAttribute(n3), this.morphTargetsRelative ? (ws.addVectors(this.boundingBox.min, bs.min), this.boundingBox.expandByPoint(ws), ws.addVectors(this.boundingBox.max, bs.max), this.boundingBox.expandByPoint(ws)) : (this.boundingBox.expandByPoint(bs.min), this.boundingBox.expandByPoint(bs.max));
        }
      } else this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
    }
    computeBoundingSphere() {
      null === this.boundingSphere && (this.boundingSphere = new Ji());
      const t2 = this.attributes.position, e2 = this.morphAttributes.position;
      if (t2 && t2.isGLBufferAttribute) return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), void this.boundingSphere.set(new Ci(), 1 / 0);
      if (t2) {
        const n2 = this.boundingSphere.center;
        if (bs.setFromBufferAttribute(t2), e2) for (let t3 = 0, n3 = e2.length; t3 < n3; t3++) {
          const n4 = e2[t3];
          Ts.setFromBufferAttribute(n4), this.morphTargetsRelative ? (ws.addVectors(bs.min, Ts.min), bs.expandByPoint(ws), ws.addVectors(bs.max, Ts.max), bs.expandByPoint(ws)) : (bs.expandByPoint(Ts.min), bs.expandByPoint(Ts.max));
        }
        bs.getCenter(n2);
        let i = 0;
        for (let e3 = 0, r = t2.count; e3 < r; e3++) ws.fromBufferAttribute(t2, e3), i = Math.max(i, n2.distanceToSquared(ws));
        if (e2) for (let r = 0, s = e2.length; r < s; r++) {
          const s2 = e2[r], a = this.morphTargetsRelative;
          for (let e3 = 0, r2 = s2.count; e3 < r2; e3++) ws.fromBufferAttribute(s2, e3), a && (Ss.fromBufferAttribute(t2, e3), ws.add(Ss)), i = Math.max(i, n2.distanceToSquared(ws));
        }
        this.boundingSphere.radius = Math.sqrt(i), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
      }
    }
    computeTangents() {
      const t2 = this.index, e2 = this.attributes;
      if (null === t2 || void 0 === e2.position || void 0 === e2.normal || void 0 === e2.uv) return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      const n2 = e2.position, i = e2.normal, r = e2.uv;
      false === this.hasAttribute("tangent") && this.setAttribute("tangent", new cs(new Float32Array(4 * n2.count), 4));
      const s = this.getAttribute("tangent"), a = [], o = [];
      for (let t3 = 0; t3 < n2.count; t3++) a[t3] = new Ci(), o[t3] = new Ci();
      const l = new Ci(), c = new Ci(), h = new Ci(), u2 = new Jn(), d2 = new Jn(), p2 = new Jn(), m = new Ci(), f = new Ci();
      function g2(t3, e3, i2) {
        l.fromBufferAttribute(n2, t3), c.fromBufferAttribute(n2, e3), h.fromBufferAttribute(n2, i2), u2.fromBufferAttribute(r, t3), d2.fromBufferAttribute(r, e3), p2.fromBufferAttribute(r, i2), c.sub(l), h.sub(l), d2.sub(u2), p2.sub(u2);
        const s2 = 1 / (d2.x * p2.y - p2.x * d2.y);
        isFinite(s2) && (m.copy(c).multiplyScalar(p2.y).addScaledVector(h, -d2.y).multiplyScalar(s2), f.copy(h).multiplyScalar(d2.x).addScaledVector(c, -p2.x).multiplyScalar(s2), a[t3].add(m), a[e3].add(m), a[i2].add(m), o[t3].add(f), o[e3].add(f), o[i2].add(f));
      }
      let v = this.groups;
      0 === v.length && (v = [{ start: 0, count: t2.count }]);
      for (let e3 = 0, n3 = v.length; e3 < n3; ++e3) {
        const n4 = v[e3], i2 = n4.start;
        for (let e4 = i2, r2 = i2 + n4.count; e4 < r2; e4 += 3) g2(t2.getX(e4 + 0), t2.getX(e4 + 1), t2.getX(e4 + 2));
      }
      const _ = new Ci(), x = new Ci(), y2 = new Ci(), M3 = new Ci();
      function S3(t3) {
        y2.fromBufferAttribute(i, t3), M3.copy(y2);
        const e3 = a[t3];
        _.copy(e3), _.sub(y2.multiplyScalar(y2.dot(e3))).normalize(), x.crossVectors(M3, e3);
        const n3 = x.dot(o[t3]) < 0 ? -1 : 1;
        s.setXYZW(t3, _.x, _.y, _.z, n3);
      }
      for (let e3 = 0, n3 = v.length; e3 < n3; ++e3) {
        const n4 = v[e3], i2 = n4.start;
        for (let e4 = i2, r2 = i2 + n4.count; e4 < r2; e4 += 3) S3(t2.getX(e4 + 0)), S3(t2.getX(e4 + 1)), S3(t2.getX(e4 + 2));
      }
    }
    computeVertexNormals() {
      const t2 = this.index, e2 = this.getAttribute("position");
      if (void 0 !== e2) {
        let n2 = this.getAttribute("normal");
        if (void 0 === n2) n2 = new cs(new Float32Array(3 * e2.count), 3), this.setAttribute("normal", n2);
        else for (let t3 = 0, e3 = n2.count; t3 < e3; t3++) n2.setXYZ(t3, 0, 0, 0);
        const i = new Ci(), r = new Ci(), s = new Ci(), a = new Ci(), o = new Ci(), l = new Ci(), c = new Ci(), h = new Ci();
        if (t2) for (let u2 = 0, d2 = t2.count; u2 < d2; u2 += 3) {
          const d3 = t2.getX(u2 + 0), p2 = t2.getX(u2 + 1), m = t2.getX(u2 + 2);
          i.fromBufferAttribute(e2, d3), r.fromBufferAttribute(e2, p2), s.fromBufferAttribute(e2, m), c.subVectors(s, r), h.subVectors(i, r), c.cross(h), a.fromBufferAttribute(n2, d3), o.fromBufferAttribute(n2, p2), l.fromBufferAttribute(n2, m), a.add(c), o.add(c), l.add(c), n2.setXYZ(d3, a.x, a.y, a.z), n2.setXYZ(p2, o.x, o.y, o.z), n2.setXYZ(m, l.x, l.y, l.z);
        }
        else for (let t3 = 0, a2 = e2.count; t3 < a2; t3 += 3) i.fromBufferAttribute(e2, t3 + 0), r.fromBufferAttribute(e2, t3 + 1), s.fromBufferAttribute(e2, t3 + 2), c.subVectors(s, r), h.subVectors(i, r), c.cross(h), n2.setXYZ(t3 + 0, c.x, c.y, c.z), n2.setXYZ(t3 + 1, c.x, c.y, c.z), n2.setXYZ(t3 + 2, c.x, c.y, c.z);
        this.normalizeNormals(), n2.needsUpdate = true;
      }
    }
    normalizeNormals() {
      const t2 = this.attributes.normal;
      for (let e2 = 0, n2 = t2.count; e2 < n2; e2++) ws.fromBufferAttribute(t2, e2), ws.normalize(), t2.setXYZ(e2, ws.x, ws.y, ws.z);
    }
    toNonIndexed() {
      function t2(t3, e3) {
        const n3 = t3.array, i2 = t3.itemSize, r2 = t3.normalized, s2 = new n3.constructor(e3.length * i2);
        let a = 0, o = 0;
        for (let r3 = 0, l = e3.length; r3 < l; r3++) {
          a = t3.isInterleavedBufferAttribute ? e3[r3] * t3.data.stride + t3.offset : e3[r3] * i2;
          for (let t4 = 0; t4 < i2; t4++) s2[o++] = n3[a++];
        }
        return new cs(s2, i2, r2);
      }
      if (null === this.index) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
      const e2 = new _Es(), n2 = this.index.array, i = this.attributes;
      for (const r2 in i) {
        const s2 = t2(i[r2], n2);
        e2.setAttribute(r2, s2);
      }
      const r = this.morphAttributes;
      for (const i2 in r) {
        const s2 = [], a = r[i2];
        for (let e3 = 0, i3 = a.length; e3 < i3; e3++) {
          const i4 = t2(a[e3], n2);
          s2.push(i4);
        }
        e2.morphAttributes[i2] = s2;
      }
      e2.morphTargetsRelative = this.morphTargetsRelative;
      const s = this.groups;
      for (let t3 = 0, n3 = s.length; t3 < n3; t3++) {
        const n4 = s[t3];
        e2.addGroup(n4.start, n4.count, n4.materialIndex);
      }
      return e2;
    }
    toJSON() {
      const t2 = { metadata: { version: 4.6, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
      if (t2.uuid = this.uuid, t2.type = this.type, "" !== this.name && (t2.name = this.name), Object.keys(this.userData).length > 0 && (t2.userData = this.userData), void 0 !== this.parameters) {
        const e3 = this.parameters;
        for (const n3 in e3) void 0 !== e3[n3] && (t2[n3] = e3[n3]);
        return t2;
      }
      t2.data = { attributes: {} };
      const e2 = this.index;
      null !== e2 && (t2.data.index = { type: e2.array.constructor.name, array: Array.prototype.slice.call(e2.array) });
      const n2 = this.attributes;
      for (const e3 in n2) {
        const i2 = n2[e3];
        t2.data.attributes[e3] = i2.toJSON(t2.data);
      }
      const i = {};
      let r = false;
      for (const e3 in this.morphAttributes) {
        const n3 = this.morphAttributes[e3], s2 = [];
        for (let e4 = 0, i2 = n3.length; e4 < i2; e4++) {
          const i3 = n3[e4];
          s2.push(i3.toJSON(t2.data));
        }
        s2.length > 0 && (i[e3] = s2, r = true);
      }
      r && (t2.data.morphAttributes = i, t2.data.morphTargetsRelative = this.morphTargetsRelative);
      const s = this.groups;
      s.length > 0 && (t2.data.groups = JSON.parse(JSON.stringify(s)));
      const a = this.boundingSphere;
      return null !== a && (t2.data.boundingSphere = { center: a.center.toArray(), radius: a.radius }), t2;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t2) {
      this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
      const e2 = {};
      this.name = t2.name;
      const n2 = t2.index;
      null !== n2 && this.setIndex(n2.clone(e2));
      const i = t2.attributes;
      for (const t3 in i) {
        const n3 = i[t3];
        this.setAttribute(t3, n3.clone(e2));
      }
      const r = t2.morphAttributes;
      for (const t3 in r) {
        const n3 = [], i2 = r[t3];
        for (let t4 = 0, r2 = i2.length; t4 < r2; t4++) n3.push(i2[t4].clone(e2));
        this.morphAttributes[t3] = n3;
      }
      this.morphTargetsRelative = t2.morphTargetsRelative;
      const s = t2.groups;
      for (let t3 = 0, e3 = s.length; t3 < e3; t3++) {
        const e4 = s[t3];
        this.addGroup(e4.start, e4.count, e4.materialIndex);
      }
      const a = t2.boundingBox;
      null !== a && (this.boundingBox = a.clone());
      const o = t2.boundingSphere;
      return null !== o && (this.boundingSphere = o.clone()), this.drawRange.start = t2.drawRange.start, this.drawRange.count = t2.drawRange.count, this.userData = t2.userData, this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  };
  var As = new sr();
  var Rs = new rr();
  var Cs = new Ji();
  var Is = new Ci();
  var Ps = new Ci();
  var Ls = new Ci();
  var Us = new Ci();
  var Ds = new Ci();
  var Ns = new Ci();
  var Os = new Ci();
  var Fs = new Ci();
  var Bs = class extends Lr {
    constructor(t2 = new Es(), e2 = new es()) {
      super(), this.isMesh = true, this.type = "Mesh", this.geometry = t2, this.material = e2, this.updateMorphTargets();
    }
    copy(t2, e2) {
      return super.copy(t2, e2), void 0 !== t2.morphTargetInfluences && (this.morphTargetInfluences = t2.morphTargetInfluences.slice()), void 0 !== t2.morphTargetDictionary && (this.morphTargetDictionary = Object.assign({}, t2.morphTargetDictionary)), this.material = Array.isArray(t2.material) ? t2.material.slice() : t2.material, this.geometry = t2.geometry, this;
    }
    updateMorphTargets() {
      const t2 = this.geometry.morphAttributes, e2 = Object.keys(t2);
      if (e2.length > 0) {
        const n2 = t2[e2[0]];
        if (void 0 !== n2) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let t3 = 0, e3 = n2.length; t3 < e3; t3++) {
            const e4 = n2[t3].name || String(t3);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[e4] = t3;
          }
        }
      }
    }
    getVertexPosition(t2, e2) {
      const n2 = this.geometry, i = n2.attributes.position, r = n2.morphAttributes.position, s = n2.morphTargetsRelative;
      e2.fromBufferAttribute(i, t2);
      const a = this.morphTargetInfluences;
      if (r && a) {
        Ns.set(0, 0, 0);
        for (let n3 = 0, i2 = r.length; n3 < i2; n3++) {
          const i3 = a[n3], o = r[n3];
          0 !== i3 && (Ds.fromBufferAttribute(o, t2), s ? Ns.addScaledVector(Ds, i3) : Ns.addScaledVector(Ds.sub(e2), i3));
        }
        e2.add(Ns);
      }
      return e2;
    }
    raycast(t2, e2) {
      const n2 = this.geometry, i = this.material, r = this.matrixWorld;
      if (void 0 !== i) {
        if (null === n2.boundingSphere && n2.computeBoundingSphere(), Cs.copy(n2.boundingSphere), Cs.applyMatrix4(r), Rs.copy(t2.ray).recast(t2.near), false === Cs.containsPoint(Rs.origin)) {
          if (null === Rs.intersectSphere(Cs, Is)) return;
          if (Rs.origin.distanceToSquared(Is) > (t2.far - t2.near) ** 2) return;
        }
        As.copy(r).invert(), Rs.copy(t2.ray).applyMatrix4(As), null !== n2.boundingBox && false === Rs.intersectsBox(n2.boundingBox) || this._computeIntersections(t2, e2, Rs);
      }
    }
    _computeIntersections(t2, e2, n2) {
      let i;
      const r = this.geometry, s = this.material, a = r.index, o = r.attributes.position, l = r.attributes.uv, c = r.attributes.uv1, h = r.attributes.normal, u2 = r.groups, d2 = r.drawRange;
      if (null !== a) if (Array.isArray(s)) for (let r2 = 0, o2 = u2.length; r2 < o2; r2++) {
        const o3 = u2[r2], p2 = s[o3.materialIndex];
        for (let r3 = Math.max(o3.start, d2.start), s2 = Math.min(a.count, Math.min(o3.start + o3.count, d2.start + d2.count)); r3 < s2; r3 += 3) {
          i = zs(this, p2, t2, n2, l, c, h, a.getX(r3), a.getX(r3 + 1), a.getX(r3 + 2)), i && (i.faceIndex = Math.floor(r3 / 3), i.face.materialIndex = o3.materialIndex, e2.push(i));
        }
      }
      else {
        for (let r2 = Math.max(0, d2.start), o2 = Math.min(a.count, d2.start + d2.count); r2 < o2; r2 += 3) {
          i = zs(this, s, t2, n2, l, c, h, a.getX(r2), a.getX(r2 + 1), a.getX(r2 + 2)), i && (i.faceIndex = Math.floor(r2 / 3), e2.push(i));
        }
      }
      else if (void 0 !== o) if (Array.isArray(s)) for (let r2 = 0, a2 = u2.length; r2 < a2; r2++) {
        const a3 = u2[r2], p2 = s[a3.materialIndex];
        for (let r3 = Math.max(a3.start, d2.start), s2 = Math.min(o.count, Math.min(a3.start + a3.count, d2.start + d2.count)); r3 < s2; r3 += 3) {
          i = zs(this, p2, t2, n2, l, c, h, r3, r3 + 1, r3 + 2), i && (i.faceIndex = Math.floor(r3 / 3), i.face.materialIndex = a3.materialIndex, e2.push(i));
        }
      }
      else {
        for (let r2 = Math.max(0, d2.start), a2 = Math.min(o.count, d2.start + d2.count); r2 < a2; r2 += 3) {
          i = zs(this, s, t2, n2, l, c, h, r2, r2 + 1, r2 + 2), i && (i.faceIndex = Math.floor(r2 / 3), e2.push(i));
        }
      }
    }
  };
  function zs(t2, e2, n2, i, r, s, a, o, l, c) {
    t2.getVertexPosition(o, Ps), t2.getVertexPosition(l, Ls), t2.getVertexPosition(c, Us);
    const h = (function(t3, e3, n3, i2, r2, s2, a2, o2) {
      let l2;
      if (l2 = 1 === e3.side ? i2.intersectTriangle(a2, s2, r2, true, o2) : i2.intersectTriangle(r2, s2, a2, 0 === e3.side, o2), null === l2) return null;
      Fs.copy(o2), Fs.applyMatrix4(t3.matrixWorld);
      const c2 = n3.ray.origin.distanceTo(Fs);
      return c2 < n3.near || c2 > n3.far ? null : { distance: c2, point: Fs.clone(), object: t3 };
    })(t2, e2, n2, i, Ps, Ls, Us, Os);
    if (h) {
      const t3 = new Ci();
      jr.getBarycoord(Os, Ps, Ls, Us, t3), r && (h.uv = jr.getInterpolatedAttribute(r, o, l, c, t3, new Jn())), s && (h.uv1 = jr.getInterpolatedAttribute(s, o, l, c, t3, new Jn())), a && (h.normal = jr.getInterpolatedAttribute(a, o, l, c, t3, new Ci()), h.normal.dot(i.direction) > 0 && h.normal.multiplyScalar(-1));
      const e3 = { a: o, b: l, c, normal: new Ci(), materialIndex: 0 };
      jr.getNormal(Ps, Ls, Us, e3.normal), h.face = e3, h.barycoord = t3;
    }
    return h;
  }
  var ks = class _ks extends Es {
    constructor(t2 = 1, e2 = 1, n2 = 1, i = 1, r = 1, s = 1) {
      super(), this.type = "BoxGeometry", this.parameters = { width: t2, height: e2, depth: n2, widthSegments: i, heightSegments: r, depthSegments: s };
      const a = this;
      i = Math.floor(i), r = Math.floor(r), s = Math.floor(s);
      const o = [], l = [], c = [], h = [];
      let u2 = 0, d2 = 0;
      function p2(t3, e3, n3, i2, r2, s2, p3, m, f, g2, v) {
        const _ = s2 / f, x = p3 / g2, y2 = s2 / 2, M3 = p3 / 2, S3 = m / 2, b = f + 1, T = g2 + 1;
        let w2 = 0, E2 = 0;
        const A2 = new Ci();
        for (let s3 = 0; s3 < T; s3++) {
          const a2 = s3 * x - M3;
          for (let o2 = 0; o2 < b; o2++) {
            const u3 = o2 * _ - y2;
            A2[t3] = u3 * i2, A2[e3] = a2 * r2, A2[n3] = S3, l.push(A2.x, A2.y, A2.z), A2[t3] = 0, A2[e3] = 0, A2[n3] = m > 0 ? 1 : -1, c.push(A2.x, A2.y, A2.z), h.push(o2 / f), h.push(1 - s3 / g2), w2 += 1;
          }
        }
        for (let t4 = 0; t4 < g2; t4++) for (let e4 = 0; e4 < f; e4++) {
          const n4 = u2 + e4 + b * t4, i3 = u2 + e4 + b * (t4 + 1), r3 = u2 + (e4 + 1) + b * (t4 + 1), s3 = u2 + (e4 + 1) + b * t4;
          o.push(n4, i3, s3), o.push(i3, r3, s3), E2 += 6;
        }
        a.addGroup(d2, E2, v), d2 += E2, u2 += w2;
      }
      p2("z", "y", "x", -1, -1, n2, e2, t2, s, r, 0), p2("z", "y", "x", 1, -1, n2, e2, -t2, s, r, 1), p2("x", "z", "y", 1, 1, t2, n2, e2, i, s, 2), p2("x", "z", "y", 1, -1, t2, n2, -e2, i, s, 3), p2("x", "y", "z", 1, -1, t2, e2, n2, i, r, 4), p2("x", "y", "z", -1, -1, t2, e2, -n2, i, r, 5), this.setIndex(o), this.setAttribute("position", new _s(l, 3)), this.setAttribute("normal", new _s(c, 3)), this.setAttribute("uv", new _s(h, 2));
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
    static fromJSON(t2) {
      return new _ks(t2.width, t2.height, t2.depth, t2.widthSegments, t2.heightSegments, t2.depthSegments);
    }
  };
  function Vs(t2) {
    const e2 = {};
    for (const n2 in t2) {
      e2[n2] = {};
      for (const i in t2[n2]) {
        const r = t2[n2][i];
        r && (r.isColor || r.isMatrix3 || r.isMatrix4 || r.isVector2 || r.isVector3 || r.isVector4 || r.isTexture || r.isQuaternion) ? r.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e2[n2][i] = null) : e2[n2][i] = r.clone() : Array.isArray(r) ? e2[n2][i] = r.slice() : e2[n2][i] = r;
      }
    }
    return e2;
  }
  function Hs(t2) {
    const e2 = {};
    for (let n2 = 0; n2 < t2.length; n2++) {
      const i = Vs(t2[n2]);
      for (const t3 in i) e2[t3] = i[t3];
    }
    return e2;
  }
  function Gs(t2) {
    const e2 = t2.getRenderTarget();
    return null === e2 ? t2.outputColorSpace : true === e2.isXRRenderTarget ? e2.texture.colorSpace : ai.workingColorSpace;
  }
  var Ws = { clone: Vs, merge: Hs };
  var Xs = class extends ts {
    static get type() {
      return "ShaderMaterial";
    }
    constructor(t2) {
      super(), this.isShaderMaterial = true, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = "void main() {\n	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}", this.fragmentShader = "void main() {\n	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}", this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, void 0 !== t2 && this.setValues(t2);
    }
    copy(t2) {
      return super.copy(t2), this.fragmentShader = t2.fragmentShader, this.vertexShader = t2.vertexShader, this.uniforms = Vs(t2.uniforms), this.uniformsGroups = (function(t3) {
        const e2 = [];
        for (let n2 = 0; n2 < t3.length; n2++) e2.push(t3[n2].clone());
        return e2;
      })(t2.uniformsGroups), this.defines = Object.assign({}, t2.defines), this.wireframe = t2.wireframe, this.wireframeLinewidth = t2.wireframeLinewidth, this.fog = t2.fog, this.lights = t2.lights, this.clipping = t2.clipping, this.extensions = Object.assign({}, t2.extensions), this.glslVersion = t2.glslVersion, this;
    }
    toJSON(t2) {
      const e2 = super.toJSON(t2);
      e2.glslVersion = this.glslVersion, e2.uniforms = {};
      for (const n3 in this.uniforms) {
        const i = this.uniforms[n3].value;
        i && i.isTexture ? e2.uniforms[n3] = { type: "t", value: i.toJSON(t2).uuid } : i && i.isColor ? e2.uniforms[n3] = { type: "c", value: i.getHex() } : i && i.isVector2 ? e2.uniforms[n3] = { type: "v2", value: i.toArray() } : i && i.isVector3 ? e2.uniforms[n3] = { type: "v3", value: i.toArray() } : i && i.isVector4 ? e2.uniforms[n3] = { type: "v4", value: i.toArray() } : i && i.isMatrix3 ? e2.uniforms[n3] = { type: "m3", value: i.toArray() } : i && i.isMatrix4 ? e2.uniforms[n3] = { type: "m4", value: i.toArray() } : e2.uniforms[n3] = { value: i };
      }
      Object.keys(this.defines).length > 0 && (e2.defines = this.defines), e2.vertexShader = this.vertexShader, e2.fragmentShader = this.fragmentShader, e2.lights = this.lights, e2.clipping = this.clipping;
      const n2 = {};
      for (const t3 in this.extensions) true === this.extensions[t3] && (n2[t3] = true);
      return Object.keys(n2).length > 0 && (e2.extensions = n2), e2;
    }
  };
  var js = class extends Lr {
    constructor() {
      super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new sr(), this.projectionMatrix = new sr(), this.projectionMatrixInverse = new sr(), this.coordinateSystem = On;
    }
    copy(t2, e2) {
      return super.copy(t2, e2), this.matrixWorldInverse.copy(t2.matrixWorldInverse), this.projectionMatrix.copy(t2.projectionMatrix), this.projectionMatrixInverse.copy(t2.projectionMatrixInverse), this.coordinateSystem = t2.coordinateSystem, this;
    }
    getWorldDirection(t2) {
      return super.getWorldDirection(t2).negate();
    }
    updateMatrixWorld(t2) {
      super.updateMatrixWorld(t2), this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    updateWorldMatrix(t2, e2) {
      super.updateWorldMatrix(t2, e2), this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  var qs = new Ci();
  var Ys = new Jn();
  var Zs = new Jn();
  var Js = class extends js {
    constructor(t2 = 50, e2 = 1, n2 = 0.1, i = 2e3) {
      super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = t2, this.zoom = 1, this.near = n2, this.far = i, this.focus = 10, this.aspect = e2, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
    }
    copy(t2, e2) {
      return super.copy(t2, e2), this.fov = t2.fov, this.zoom = t2.zoom, this.near = t2.near, this.far = t2.far, this.focus = t2.focus, this.aspect = t2.aspect, this.view = null === t2.view ? null : Object.assign({}, t2.view), this.filmGauge = t2.filmGauge, this.filmOffset = t2.filmOffset, this;
    }
    setFocalLength(t2) {
      const e2 = 0.5 * this.getFilmHeight() / t2;
      this.fov = 2 * Hn * Math.atan(e2), this.updateProjectionMatrix();
    }
    getFocalLength() {
      const t2 = Math.tan(0.5 * Vn * this.fov);
      return 0.5 * this.getFilmHeight() / t2;
    }
    getEffectiveFOV() {
      return 2 * Hn * Math.atan(Math.tan(0.5 * Vn * this.fov) / this.zoom);
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1);
    }
    getViewBounds(t2, e2, n2) {
      qs.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e2.set(qs.x, qs.y).multiplyScalar(-t2 / qs.z), qs.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n2.set(qs.x, qs.y).multiplyScalar(-t2 / qs.z);
    }
    getViewSize(t2, e2) {
      return this.getViewBounds(t2, Ys, Zs), e2.subVectors(Zs, Ys);
    }
    setViewOffset(t2, e2, n2, i, r, s) {
      this.aspect = t2 / e2, null === this.view && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = t2, this.view.fullHeight = e2, this.view.offsetX = n2, this.view.offsetY = i, this.view.width = r, this.view.height = s, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      null !== this.view && (this.view.enabled = false), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      const t2 = this.near;
      let e2 = t2 * Math.tan(0.5 * Vn * this.fov) / this.zoom, n2 = 2 * e2, i = this.aspect * n2, r = -0.5 * i;
      const s = this.view;
      if (null !== this.view && this.view.enabled) {
        const t3 = s.fullWidth, a2 = s.fullHeight;
        r += s.offsetX * i / t3, e2 -= s.offsetY * n2 / a2, i *= s.width / t3, n2 *= s.height / a2;
      }
      const a = this.filmOffset;
      0 !== a && (r += t2 * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + i, e2, e2 - n2, t2, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(t2) {
      const e2 = super.toJSON(t2);
      return e2.object.fov = this.fov, e2.object.zoom = this.zoom, e2.object.near = this.near, e2.object.far = this.far, e2.object.focus = this.focus, e2.object.aspect = this.aspect, null !== this.view && (e2.object.view = Object.assign({}, this.view)), e2.object.filmGauge = this.filmGauge, e2.object.filmOffset = this.filmOffset, e2;
    }
  };
  var Ks = -90;
  var $s = class extends Lr {
    constructor(t2, e2, n2) {
      super(), this.type = "CubeCamera", this.renderTarget = n2, this.coordinateSystem = null, this.activeMipmapLevel = 0;
      const i = new Js(Ks, 1, t2, e2);
      i.layers = this.layers, this.add(i);
      const r = new Js(Ks, 1, t2, e2);
      r.layers = this.layers, this.add(r);
      const s = new Js(Ks, 1, t2, e2);
      s.layers = this.layers, this.add(s);
      const a = new Js(Ks, 1, t2, e2);
      a.layers = this.layers, this.add(a);
      const o = new Js(Ks, 1, t2, e2);
      o.layers = this.layers, this.add(o);
      const l = new Js(Ks, 1, t2, e2);
      l.layers = this.layers, this.add(l);
    }
    updateCoordinateSystem() {
      const t2 = this.coordinateSystem, e2 = this.children.concat(), [n2, i, r, s, a, o] = e2;
      for (const t3 of e2) this.remove(t3);
      if (t2 === On) n2.up.set(0, 1, 0), n2.lookAt(1, 0, 0), i.up.set(0, 1, 0), i.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), s.up.set(0, 0, 1), s.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), o.up.set(0, 1, 0), o.lookAt(0, 0, -1);
      else {
        if (t2 !== Fn) throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t2);
        n2.up.set(0, -1, 0), n2.lookAt(-1, 0, 0), i.up.set(0, -1, 0), i.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), s.up.set(0, 0, -1), s.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), o.up.set(0, -1, 0), o.lookAt(0, 0, -1);
      }
      for (const t3 of e2) this.add(t3), t3.updateMatrixWorld();
    }
    update(t2, e2) {
      null === this.parent && this.updateMatrixWorld();
      const { renderTarget: n2, activeMipmapLevel: i } = this;
      this.coordinateSystem !== t2.coordinateSystem && (this.coordinateSystem = t2.coordinateSystem, this.updateCoordinateSystem());
      const [r, s, a, o, l, c] = this.children, h = t2.getRenderTarget(), u2 = t2.getActiveCubeFace(), d2 = t2.getActiveMipmapLevel(), p2 = t2.xr.enabled;
      t2.xr.enabled = false;
      const m = n2.texture.generateMipmaps;
      n2.texture.generateMipmaps = false, t2.setRenderTarget(n2, 0, i), t2.render(e2, r), t2.setRenderTarget(n2, 1, i), t2.render(e2, s), t2.setRenderTarget(n2, 2, i), t2.render(e2, a), t2.setRenderTarget(n2, 3, i), t2.render(e2, o), t2.setRenderTarget(n2, 4, i), t2.render(e2, l), n2.texture.generateMipmaps = m, t2.setRenderTarget(n2, 5, i), t2.render(e2, c), t2.setRenderTarget(h, u2, d2), t2.xr.enabled = p2, n2.texture.needsPMREMUpdate = true;
    }
  };
  var Qs = class extends yi {
    constructor(t2, e2, n2, i, r, s, a, o, l, c) {
      super(t2 = void 0 !== t2 ? t2 : [], e2 = void 0 !== e2 ? e2 : lt, n2, i, r, s, a, o, l, c), this.isCubeTexture = true, this.flipY = false;
    }
    get images() {
      return this.image;
    }
    set images(t2) {
      this.image = t2;
    }
  };
  var ta = class extends bi {
    constructor(t2 = 1, e2 = {}) {
      super(t2, t2, e2), this.isWebGLCubeRenderTarget = true;
      const n2 = { width: t2, height: t2, depth: 1 }, i = [n2, n2, n2, n2, n2, n2];
      this.texture = new Qs(i, e2.mapping, e2.wrapS, e2.wrapT, e2.magFilter, e2.minFilter, e2.format, e2.type, e2.anisotropy, e2.colorSpace), this.texture.isRenderTargetTexture = true, this.texture.generateMipmaps = void 0 !== e2.generateMipmaps && e2.generateMipmaps, this.texture.minFilter = void 0 !== e2.minFilter ? e2.minFilter : Mt;
    }
    fromEquirectangularTexture(t2, e2) {
      this.texture.type = e2.type, this.texture.colorSpace = e2.colorSpace, this.texture.generateMipmaps = e2.generateMipmaps, this.texture.minFilter = e2.minFilter, this.texture.magFilter = e2.magFilter;
      const n2 = { uniforms: { tEquirect: { value: null } }, vertexShader: "\n\n				varying vec3 vWorldDirection;\n\n				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n				}\n\n				void main() {\n\n					vWorldDirection = transformDirection( position, modelMatrix );\n\n					#include <begin_vertex>\n					#include <project_vertex>\n\n				}\n			", fragmentShader: "\n\n				uniform sampler2D tEquirect;\n\n				varying vec3 vWorldDirection;\n\n				#include <common>\n\n				void main() {\n\n					vec3 direction = normalize( vWorldDirection );\n\n					vec2 sampleUV = equirectUv( direction );\n\n					gl_FragColor = texture2D( tEquirect, sampleUV );\n\n				}\n			" }, i = new ks(5, 5, 5), r = new Xs({ name: "CubemapFromEquirect", uniforms: Vs(n2.uniforms), vertexShader: n2.vertexShader, fragmentShader: n2.fragmentShader, side: 1, blending: 0 });
      r.uniforms.tEquirect.value = e2;
      const s = new Bs(i, r), a = e2.minFilter;
      e2.minFilter === Tt && (e2.minFilter = Mt);
      return new $s(1, 10, this).update(t2, s), e2.minFilter = a, s.geometry.dispose(), s.material.dispose(), this;
    }
    clear(t2, e2, n2, i) {
      const r = t2.getRenderTarget();
      for (let r2 = 0; r2 < 6; r2++) t2.setRenderTarget(this, r2), t2.clear(e2, n2, i);
      t2.setRenderTarget(r);
    }
  };
  var ea = new Ci();
  var na = new Ci();
  var ia = new Kn();
  var ra = class {
    constructor(t2 = new Ci(1, 0, 0), e2 = 0) {
      this.isPlane = true, this.normal = t2, this.constant = e2;
    }
    set(t2, e2) {
      return this.normal.copy(t2), this.constant = e2, this;
    }
    setComponents(t2, e2, n2, i) {
      return this.normal.set(t2, e2, n2), this.constant = i, this;
    }
    setFromNormalAndCoplanarPoint(t2, e2) {
      return this.normal.copy(t2), this.constant = -e2.dot(this.normal), this;
    }
    setFromCoplanarPoints(t2, e2, n2) {
      const i = ea.subVectors(n2, e2).cross(na.subVectors(t2, e2)).normalize();
      return this.setFromNormalAndCoplanarPoint(i, t2), this;
    }
    copy(t2) {
      return this.normal.copy(t2.normal), this.constant = t2.constant, this;
    }
    normalize() {
      const t2 = 1 / this.normal.length();
      return this.normal.multiplyScalar(t2), this.constant *= t2, this;
    }
    negate() {
      return this.constant *= -1, this.normal.negate(), this;
    }
    distanceToPoint(t2) {
      return this.normal.dot(t2) + this.constant;
    }
    distanceToSphere(t2) {
      return this.distanceToPoint(t2.center) - t2.radius;
    }
    projectPoint(t2, e2) {
      return e2.copy(t2).addScaledVector(this.normal, -this.distanceToPoint(t2));
    }
    intersectLine(t2, e2) {
      const n2 = t2.delta(ea), i = this.normal.dot(n2);
      if (0 === i) return 0 === this.distanceToPoint(t2.start) ? e2.copy(t2.start) : null;
      const r = -(t2.start.dot(this.normal) + this.constant) / i;
      return r < 0 || r > 1 ? null : e2.copy(t2.start).addScaledVector(n2, r);
    }
    intersectsLine(t2) {
      const e2 = this.distanceToPoint(t2.start), n2 = this.distanceToPoint(t2.end);
      return e2 < 0 && n2 > 0 || n2 < 0 && e2 > 0;
    }
    intersectsBox(t2) {
      return t2.intersectsPlane(this);
    }
    intersectsSphere(t2) {
      return t2.intersectsPlane(this);
    }
    coplanarPoint(t2) {
      return t2.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(t2, e2) {
      const n2 = e2 || ia.getNormalMatrix(t2), i = this.coplanarPoint(ea).applyMatrix4(t2), r = this.normal.applyMatrix3(n2).normalize();
      return this.constant = -i.dot(r), this;
    }
    translate(t2) {
      return this.constant -= t2.dot(this.normal), this;
    }
    equals(t2) {
      return t2.normal.equals(this.normal) && t2.constant === this.constant;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  var sa = new Ji();
  var aa = new Ci();
  var oa = class {
    constructor(t2 = new ra(), e2 = new ra(), n2 = new ra(), i = new ra(), r = new ra(), s = new ra()) {
      this.planes = [t2, e2, n2, i, r, s];
    }
    set(t2, e2, n2, i, r, s) {
      const a = this.planes;
      return a[0].copy(t2), a[1].copy(e2), a[2].copy(n2), a[3].copy(i), a[4].copy(r), a[5].copy(s), this;
    }
    copy(t2) {
      const e2 = this.planes;
      for (let n2 = 0; n2 < 6; n2++) e2[n2].copy(t2.planes[n2]);
      return this;
    }
    setFromProjectionMatrix(t2, e2 = 2e3) {
      const n2 = this.planes, i = t2.elements, r = i[0], s = i[1], a = i[2], o = i[3], l = i[4], c = i[5], h = i[6], u2 = i[7], d2 = i[8], p2 = i[9], m = i[10], f = i[11], g2 = i[12], v = i[13], _ = i[14], x = i[15];
      if (n2[0].setComponents(o - r, u2 - l, f - d2, x - g2).normalize(), n2[1].setComponents(o + r, u2 + l, f + d2, x + g2).normalize(), n2[2].setComponents(o + s, u2 + c, f + p2, x + v).normalize(), n2[3].setComponents(o - s, u2 - c, f - p2, x - v).normalize(), n2[4].setComponents(o - a, u2 - h, f - m, x - _).normalize(), e2 === On) n2[5].setComponents(o + a, u2 + h, f + m, x + _).normalize();
      else {
        if (e2 !== Fn) throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e2);
        n2[5].setComponents(a, h, m, _).normalize();
      }
      return this;
    }
    intersectsObject(t2) {
      if (void 0 !== t2.boundingSphere) null === t2.boundingSphere && t2.computeBoundingSphere(), sa.copy(t2.boundingSphere).applyMatrix4(t2.matrixWorld);
      else {
        const e2 = t2.geometry;
        null === e2.boundingSphere && e2.computeBoundingSphere(), sa.copy(e2.boundingSphere).applyMatrix4(t2.matrixWorld);
      }
      return this.intersectsSphere(sa);
    }
    intersectsSprite(t2) {
      return sa.center.set(0, 0, 0), sa.radius = 0.7071067811865476, sa.applyMatrix4(t2.matrixWorld), this.intersectsSphere(sa);
    }
    intersectsSphere(t2) {
      const e2 = this.planes, n2 = t2.center, i = -t2.radius;
      for (let t3 = 0; t3 < 6; t3++) {
        if (e2[t3].distanceToPoint(n2) < i) return false;
      }
      return true;
    }
    intersectsBox(t2) {
      const e2 = this.planes;
      for (let n2 = 0; n2 < 6; n2++) {
        const i = e2[n2];
        if (aa.x = i.normal.x > 0 ? t2.max.x : t2.min.x, aa.y = i.normal.y > 0 ? t2.max.y : t2.min.y, aa.z = i.normal.z > 0 ? t2.max.z : t2.min.z, i.distanceToPoint(aa) < 0) return false;
      }
      return true;
    }
    containsPoint(t2) {
      const e2 = this.planes;
      for (let n2 = 0; n2 < 6; n2++) if (e2[n2].distanceToPoint(t2) < 0) return false;
      return true;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  function la() {
    let t2 = null, e2 = false, n2 = null, i = null;
    function r(e3, s) {
      n2(e3, s), i = t2.requestAnimationFrame(r);
    }
    return { start: function() {
      true !== e2 && null !== n2 && (i = t2.requestAnimationFrame(r), e2 = true);
    }, stop: function() {
      t2.cancelAnimationFrame(i), e2 = false;
    }, setAnimationLoop: function(t3) {
      n2 = t3;
    }, setContext: function(e3) {
      t2 = e3;
    } };
  }
  function ca(t2) {
    const e2 = /* @__PURE__ */ new WeakMap();
    return { get: function(t3) {
      return t3.isInterleavedBufferAttribute && (t3 = t3.data), e2.get(t3);
    }, remove: function(n2) {
      n2.isInterleavedBufferAttribute && (n2 = n2.data);
      const i = e2.get(n2);
      i && (t2.deleteBuffer(i.buffer), e2.delete(n2));
    }, update: function(n2, i) {
      if (n2.isInterleavedBufferAttribute && (n2 = n2.data), n2.isGLBufferAttribute) {
        const t3 = e2.get(n2);
        return void ((!t3 || t3.version < n2.version) && e2.set(n2, { buffer: n2.buffer, type: n2.type, bytesPerElement: n2.elementSize, version: n2.version }));
      }
      const r = e2.get(n2);
      if (void 0 === r) e2.set(n2, (function(e3, n3) {
        const i2 = e3.array, r2 = e3.usage, s = i2.byteLength, a = t2.createBuffer();
        let o;
        if (t2.bindBuffer(n3, a), t2.bufferData(n3, i2, r2), e3.onUploadCallback(), i2 instanceof Float32Array) o = t2.FLOAT;
        else if (i2 instanceof Uint16Array) o = e3.isFloat16BufferAttribute ? t2.HALF_FLOAT : t2.UNSIGNED_SHORT;
        else if (i2 instanceof Int16Array) o = t2.SHORT;
        else if (i2 instanceof Uint32Array) o = t2.UNSIGNED_INT;
        else if (i2 instanceof Int32Array) o = t2.INT;
        else if (i2 instanceof Int8Array) o = t2.BYTE;
        else if (i2 instanceof Uint8Array) o = t2.UNSIGNED_BYTE;
        else {
          if (!(i2 instanceof Uint8ClampedArray)) throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + i2);
          o = t2.UNSIGNED_BYTE;
        }
        return { buffer: a, type: o, bytesPerElement: i2.BYTES_PER_ELEMENT, version: e3.version, size: s };
      })(n2, i));
      else if (r.version < n2.version) {
        if (r.size !== n2.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
        !(function(e3, n3, i2) {
          const r2 = n3.array, s = n3.updateRanges;
          if (t2.bindBuffer(i2, e3), 0 === s.length) t2.bufferSubData(i2, 0, r2);
          else {
            s.sort(((t3, e5) => t3.start - e5.start));
            let e4 = 0;
            for (let t3 = 1; t3 < s.length; t3++) {
              const n4 = s[e4], i3 = s[t3];
              i3.start <= n4.start + n4.count + 1 ? n4.count = Math.max(n4.count, i3.start + i3.count - n4.start) : (++e4, s[e4] = i3);
            }
            s.length = e4 + 1;
            for (let e5 = 0, n4 = s.length; e5 < n4; e5++) {
              const n5 = s[e5];
              t2.bufferSubData(i2, n5.start * r2.BYTES_PER_ELEMENT, r2, n5.start, n5.count);
            }
            n3.clearUpdateRanges();
          }
          n3.onUploadCallback();
        })(r.buffer, n2, i), r.version = n2.version;
      }
    } };
  }
  var ha = class _ha extends Es {
    constructor(t2 = 1, e2 = 1, n2 = 1, i = 1) {
      super(), this.type = "PlaneGeometry", this.parameters = { width: t2, height: e2, widthSegments: n2, heightSegments: i };
      const r = t2 / 2, s = e2 / 2, a = Math.floor(n2), o = Math.floor(i), l = a + 1, c = o + 1, h = t2 / a, u2 = e2 / o, d2 = [], p2 = [], m = [], f = [];
      for (let t3 = 0; t3 < c; t3++) {
        const e3 = t3 * u2 - s;
        for (let n3 = 0; n3 < l; n3++) {
          const i2 = n3 * h - r;
          p2.push(i2, -e3, 0), m.push(0, 0, 1), f.push(n3 / a), f.push(1 - t3 / o);
        }
      }
      for (let t3 = 0; t3 < o; t3++) for (let e3 = 0; e3 < a; e3++) {
        const n3 = e3 + l * t3, i2 = e3 + l * (t3 + 1), r2 = e3 + 1 + l * (t3 + 1), s2 = e3 + 1 + l * t3;
        d2.push(n3, i2, s2), d2.push(i2, r2, s2);
      }
      this.setIndex(d2), this.setAttribute("position", new _s(p2, 3)), this.setAttribute("normal", new _s(m, 3)), this.setAttribute("uv", new _s(f, 2));
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
    static fromJSON(t2) {
      return new _ha(t2.width, t2.height, t2.widthSegments, t2.heightSegments);
    }
  };
  var ua = { alphahash_fragment: "#ifdef USE_ALPHAHASH\n	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif", alphahash_pars_fragment: "#ifdef USE_ALPHAHASH\n	const float ALPHA_HASH_SCALE = 0.05;\n	float hash2D( vec2 value ) {\n		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n	}\n	float hash3D( vec3 value ) {\n		return hash2D( vec2( hash2D( value.xy ), value.z ) );\n	}\n	float getAlphaHashThreshold( vec3 position ) {\n		float maxDeriv = max(\n			length( dFdx( position.xyz ) ),\n			length( dFdy( position.xyz ) )\n		);\n		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n		vec2 pixScales = vec2(\n			exp2( floor( log2( pixScale ) ) ),\n			exp2( ceil( log2( pixScale ) ) )\n		);\n		vec2 alpha = vec2(\n			hash3D( floor( pixScales.x * position.xyz ) ),\n			hash3D( floor( pixScales.y * position.xyz ) )\n		);\n		float lerpFactor = fract( log2( pixScale ) );\n		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n		float a = min( lerpFactor, 1.0 - lerpFactor );\n		vec3 cases = vec3(\n			x * x / ( 2.0 * a * ( 1.0 - a ) ),\n			( x - 0.5 * a ) / ( 1.0 - a ),\n			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n		);\n		float threshold = ( x < ( 1.0 - a ) )\n			? ( ( x < a ) ? cases.x : cases.y )\n			: cases.z;\n		return clamp( threshold , 1.0e-6, 1.0 );\n	}\n#endif", alphamap_fragment: "#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif", alphamap_pars_fragment: "#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif", alphatest_fragment: "#ifdef USE_ALPHATEST\n	#ifdef ALPHA_TO_COVERAGE\n	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );\n	if ( diffuseColor.a == 0.0 ) discard;\n	#else\n	if ( diffuseColor.a < alphaTest ) discard;\n	#endif\n#endif", alphatest_pars_fragment: "#ifdef USE_ALPHATEST\n	uniform float alphaTest;\n#endif", aomap_fragment: "#ifdef USE_AOMAP\n	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n	reflectedLight.indirectDiffuse *= ambientOcclusion;\n	#if defined( USE_CLEARCOAT ) \n		clearcoatSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_SHEEN ) \n		sheenSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD )\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n	#endif\n#endif", aomap_pars_fragment: "#ifdef USE_AOMAP\n	uniform sampler2D aoMap;\n	uniform float aoMapIntensity;\n#endif", batching_pars_vertex: "#ifdef USE_BATCHING\n	#if ! defined( GL_ANGLE_multi_draw )\n	#define gl_DrawID _gl_DrawID\n	uniform int _gl_DrawID;\n	#endif\n	uniform highp sampler2D batchingTexture;\n	uniform highp usampler2D batchingIdTexture;\n	mat4 getBatchingMatrix( const in float i ) {\n		int size = textureSize( batchingTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n	float getIndirectIndex( const in int i ) {\n		int size = textureSize( batchingIdTexture, 0 ).x;\n		int x = i % size;\n		int y = i / size;\n		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );\n	}\n#endif\n#ifdef USE_BATCHING_COLOR\n	uniform sampler2D batchingColorTexture;\n	vec3 getBatchingColor( const in float i ) {\n		int size = textureSize( batchingColorTexture, 0 ).x;\n		int j = int( i );\n		int x = j % size;\n		int y = j / size;\n		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;\n	}\n#endif", batching_vertex: "#ifdef USE_BATCHING\n	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );\n#endif", begin_vertex: "vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n	vPosition = vec3( position );\n#endif", beginnormal_vertex: "vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n	vec3 objectTangent = vec3( tangent.xyz );\n#endif", bsdfs: "float G_BlinnPhong_Implicit( ) {\n	return 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( specularColor, 1.0, dotVH );\n	float G = G_BlinnPhong_Implicit( );\n	float D = D_BlinnPhong( shininess, dotNH );\n	return F * ( G * D );\n} // validated", iridescence_fragment: "#ifdef USE_IRIDESCENCE\n	const mat3 XYZ_TO_REC709 = mat3(\n		 3.2404542, -0.9692660,  0.0556434,\n		-1.5371385,  1.8760108, -0.2040259,\n		-0.4985314,  0.0415560,  1.0572252\n	);\n	vec3 Fresnel0ToIor( vec3 fresnel0 ) {\n		vec3 sqrtF0 = sqrt( fresnel0 );\n		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n	}\n	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n	}\n	float IorToFresnel0( float transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n	}\n	vec3 evalSensitivity( float OPD, vec3 shift ) {\n		float phase = 2.0 * PI * OPD * 1.0e-9;\n		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n		xyz /= 1.0685e-7;\n		vec3 rgb = XYZ_TO_REC709 * xyz;\n		return rgb;\n	}\n	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n		vec3 I;\n		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n		float cosTheta2Sq = 1.0 - sinTheta2Sq;\n		if ( cosTheta2Sq < 0.0 ) {\n			return vec3( 1.0 );\n		}\n		float cosTheta2 = sqrt( cosTheta2Sq );\n		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n		float R12 = F_Schlick( R0, 1.0, cosTheta1 );\n		float T121 = 1.0 - R12;\n		float phi12 = 0.0;\n		if ( iridescenceIOR < outsideIOR ) phi12 = PI;\n		float phi21 = PI - phi12;\n		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n		vec3 phi23 = vec3( 0.0 );\n		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n		vec3 phi = vec3( phi21 ) + phi23;\n		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n		vec3 r123 = sqrt( R123 );\n		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n		vec3 C0 = R12 + Rs;\n		I = C0;\n		vec3 Cm = Rs - T121;\n		for ( int m = 1; m <= 2; ++ m ) {\n			Cm *= r123;\n			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n			I += Cm * Sm;\n		}\n		return max( I, vec3( 0.0 ) );\n	}\n#endif", bumpmap_pars_fragment: "#ifdef USE_BUMPMAP\n	uniform sampler2D bumpMap;\n	uniform float bumpScale;\n	vec2 dHdxy_fwd() {\n		vec2 dSTdx = dFdx( vBumpMapUv );\n		vec2 dSTdy = dFdy( vBumpMapUv );\n		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n		return vec2( dBx, dBy );\n	}\n	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n		vec3 vN = surf_norm;\n		vec3 R1 = cross( vSigmaY, vN );\n		vec3 R2 = cross( vN, vSigmaX );\n		float fDet = dot( vSigmaX, R1 ) * faceDirection;\n		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n		return normalize( abs( fDet ) * surf_norm - vGrad );\n	}\n#endif", clipping_planes_fragment: "#if NUM_CLIPPING_PLANES > 0\n	vec4 plane;\n	#ifdef ALPHA_TO_COVERAGE\n		float distanceToPlane, distanceGradient;\n		float clipOpacity = 1.0;\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n			distanceGradient = fwidth( distanceToPlane ) / 2.0;\n			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			if ( clipOpacity == 0.0 ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			float unionClipOpacity = 1.0;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n				distanceGradient = fwidth( distanceToPlane ) / 2.0;\n				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			}\n			#pragma unroll_loop_end\n			clipOpacity *= 1.0 - unionClipOpacity;\n		#endif\n		diffuseColor.a *= clipOpacity;\n		if ( diffuseColor.a == 0.0 ) discard;\n	#else\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			bool clipped = true;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n			}\n			#pragma unroll_loop_end\n			if ( clipped ) discard;\n		#endif\n	#endif\n#endif", clipping_planes_pars_fragment: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif", clipping_planes_pars_vertex: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n#endif", clipping_planes_vertex: "#if NUM_CLIPPING_PLANES > 0\n	vClipPosition = - mvPosition.xyz;\n#endif", color_fragment: "#if defined( USE_COLOR_ALPHA )\n	diffuseColor *= vColor;\n#elif defined( USE_COLOR )\n	diffuseColor.rgb *= vColor;\n#endif", color_pars_fragment: "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR )\n	varying vec3 vColor;\n#endif", color_pars_vertex: "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	varying vec3 vColor;\n#endif", color_vertex: "#if defined( USE_COLOR_ALPHA )\n	vColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	vColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n	vColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n	vColor.xyz *= instanceColor.xyz;\n#endif\n#ifdef USE_BATCHING_COLOR\n	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );\n	vColor.xyz *= batchingColor.xyz;\n#endif", common: "#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n	const highp float a = 12.9898, b = 78.233, c = 43758.5453;\n	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n	return fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n	float precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n	float precisionSafeLength( vec3 v ) {\n		float maxComponent = max3( abs( v ) );\n		return length( v / maxComponent ) * maxComponent;\n	}\n#endif\nstruct IncidentLight {\n	vec3 color;\n	vec3 direction;\n	bool visible;\n};\nstruct ReflectedLight {\n	vec3 directDiffuse;\n	vec3 directSpecular;\n	vec3 indirectDiffuse;\n	vec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n	varying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nmat3 transposeMat3( const in mat3 m ) {\n	mat3 tmp;\n	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n	return tmp;\n}\nbool isPerspectiveMatrix( mat4 m ) {\n	return m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n	return vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n	return RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated", cube_uv_reflection_fragment: "#ifdef ENVMAP_TYPE_CUBE_UV\n	#define cubeUV_minMipLevel 4.0\n	#define cubeUV_minTileSize 16.0\n	float getFace( vec3 direction ) {\n		vec3 absDirection = abs( direction );\n		float face = - 1.0;\n		if ( absDirection.x > absDirection.z ) {\n			if ( absDirection.x > absDirection.y )\n				face = direction.x > 0.0 ? 0.0 : 3.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		} else {\n			if ( absDirection.z > absDirection.y )\n				face = direction.z > 0.0 ? 2.0 : 5.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		}\n		return face;\n	}\n	vec2 getUV( vec3 direction, float face ) {\n		vec2 uv;\n		if ( face == 0.0 ) {\n			uv = vec2( direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 1.0 ) {\n			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n		} else if ( face == 2.0 ) {\n			uv = vec2( - direction.x, direction.y ) / abs( direction.z );\n		} else if ( face == 3.0 ) {\n			uv = vec2( - direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 4.0 ) {\n			uv = vec2( - direction.x, direction.z ) / abs( direction.y );\n		} else {\n			uv = vec2( direction.x, direction.y ) / abs( direction.z );\n		}\n		return 0.5 * ( uv + 1.0 );\n	}\n	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n		float face = getFace( direction );\n		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n		mipInt = max( mipInt, cubeUV_minMipLevel );\n		float faceSize = exp2( mipInt );\n		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n		if ( face > 2.0 ) {\n			uv.y += faceSize;\n			face -= 3.0;\n		}\n		uv.x += face * faceSize;\n		uv.x += filterInt * 3.0 * cubeUV_minTileSize;\n		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n		uv.x *= CUBEUV_TEXEL_WIDTH;\n		uv.y *= CUBEUV_TEXEL_HEIGHT;\n		#ifdef texture2DGradEXT\n			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n		#else\n			return texture2D( envMap, uv ).rgb;\n		#endif\n	}\n	#define cubeUV_r0 1.0\n	#define cubeUV_m0 - 2.0\n	#define cubeUV_r1 0.8\n	#define cubeUV_m1 - 1.0\n	#define cubeUV_r4 0.4\n	#define cubeUV_m4 2.0\n	#define cubeUV_r5 0.305\n	#define cubeUV_m5 3.0\n	#define cubeUV_r6 0.21\n	#define cubeUV_m6 4.0\n	float roughnessToMip( float roughness ) {\n		float mip = 0.0;\n		if ( roughness >= cubeUV_r1 ) {\n			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n		} else if ( roughness >= cubeUV_r4 ) {\n			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n		} else if ( roughness >= cubeUV_r5 ) {\n			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n		} else if ( roughness >= cubeUV_r6 ) {\n			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n		} else {\n			mip = - 2.0 * log2( 1.16 * roughness );		}\n		return mip;\n	}\n	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n		float mipF = fract( mip );\n		float mipInt = floor( mip );\n		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n		if ( mipF == 0.0 ) {\n			return vec4( color0, 1.0 );\n		} else {\n			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n			return vec4( mix( color0, color1, mipF ), 1.0 );\n		}\n	}\n#endif", defaultnormal_vertex: "vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n	vec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n	mat3 bm = mat3( batchingMatrix );\n	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n	transformedNormal = bm * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = bm * transformedTangent;\n	#endif\n#endif\n#ifdef USE_INSTANCING\n	mat3 im = mat3( instanceMatrix );\n	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n	transformedNormal = im * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = im * transformedTangent;\n	#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n	transformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n	#ifdef FLIP_SIDED\n		transformedTangent = - transformedTangent;\n	#endif\n#endif", displacementmap_pars_vertex: "#ifdef USE_DISPLACEMENTMAP\n	uniform sampler2D displacementMap;\n	uniform float displacementScale;\n	uniform float displacementBias;\n#endif", displacementmap_vertex: "#ifdef USE_DISPLACEMENTMAP\n	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif", emissivemap_fragment: "#ifdef USE_EMISSIVEMAP\n	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE\n		emissiveColor = sRGBTransferEOTF( emissiveColor );\n	#endif\n	totalEmissiveRadiance *= emissiveColor.rgb;\n#endif", emissivemap_pars_fragment: "#ifdef USE_EMISSIVEMAP\n	uniform sampler2D emissiveMap;\n#endif", colorspace_fragment: "gl_FragColor = linearToOutputTexel( gl_FragColor );", colorspace_pars_fragment: "vec4 LinearTransferOETF( in vec4 value ) {\n	return value;\n}\nvec4 sRGBTransferEOTF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}", envmap_fragment: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vec3 cameraToFrag;\n		if ( isOrthographic ) {\n			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToFrag = normalize( vWorldPosition - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vec3 reflectVec = reflect( cameraToFrag, worldNormal );\n		#else\n			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n		#endif\n	#else\n		vec3 reflectVec = vReflect;\n	#endif\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n	#else\n		vec4 envColor = vec4( 0.0 );\n	#endif\n	#ifdef ENVMAP_BLENDING_MULTIPLY\n		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_MIX )\n		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_ADD )\n		outgoingLight += envColor.xyz * specularStrength * reflectivity;\n	#endif\n#endif", envmap_common_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float envMapIntensity;\n	uniform float flipEnvMap;\n	uniform mat3 envMapRotation;\n	#ifdef ENVMAP_TYPE_CUBE\n		uniform samplerCube envMap;\n	#else\n		uniform sampler2D envMap;\n	#endif\n	\n#endif", envmap_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float reflectivity;\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		varying vec3 vWorldPosition;\n		uniform float refractionRatio;\n	#else\n		varying vec3 vReflect;\n	#endif\n#endif", envmap_pars_vertex: "#ifdef USE_ENVMAP\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		\n		varying vec3 vWorldPosition;\n	#else\n		varying vec3 vReflect;\n		uniform float refractionRatio;\n	#endif\n#endif", envmap_physical_pars_fragment: "#ifdef USE_ENVMAP\n	vec3 getIBLIrradiance( const in vec3 normal ) {\n		#ifdef ENVMAP_TYPE_CUBE_UV\n			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );\n			return PI * envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n		#ifdef ENVMAP_TYPE_CUBE_UV\n			vec3 reflectVec = reflect( - viewDir, normal );\n			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );\n			return envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	#ifdef USE_ANISOTROPY\n		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n			#ifdef ENVMAP_TYPE_CUBE_UV\n				vec3 bentNormal = cross( bitangent, viewDir );\n				bentNormal = normalize( cross( bentNormal, bitangent ) );\n				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n				return getIBLRadiance( viewDir, bentNormal, roughness );\n			#else\n				return vec3( 0.0 );\n			#endif\n		}\n	#endif\n#endif", envmap_vertex: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vWorldPosition = worldPosition.xyz;\n	#else\n		vec3 cameraToVertex;\n		if ( isOrthographic ) {\n			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vReflect = reflect( cameraToVertex, worldNormal );\n		#else\n			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n		#endif\n	#endif\n#endif", fog_vertex: "#ifdef USE_FOG\n	vFogDepth = - mvPosition.z;\n#endif", fog_pars_vertex: "#ifdef USE_FOG\n	varying float vFogDepth;\n#endif", fog_fragment: "#ifdef USE_FOG\n	#ifdef FOG_EXP2\n		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n	#else\n		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n	#endif\n	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif", fog_pars_fragment: "#ifdef USE_FOG\n	uniform vec3 fogColor;\n	varying float vFogDepth;\n	#ifdef FOG_EXP2\n		uniform float fogDensity;\n	#else\n		uniform float fogNear;\n		uniform float fogFar;\n	#endif\n#endif", gradientmap_pars_fragment: "#ifdef USE_GRADIENTMAP\n	uniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n	float dotNL = dot( normal, lightDirection );\n	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n	#ifdef USE_GRADIENTMAP\n		return vec3( texture2D( gradientMap, coord ).r );\n	#else\n		vec2 fw = fwidth( coord ) * 0.5;\n		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n	#endif\n}", lightmap_pars_fragment: "#ifdef USE_LIGHTMAP\n	uniform sampler2D lightMap;\n	uniform float lightMapIntensity;\n#endif", lights_lambert_fragment: "LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;", lights_lambert_pars_fragment: "varying vec3 vViewPosition;\nstruct LambertMaterial {\n	vec3 diffuseColor;\n	float specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Lambert\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert", lights_pars_begin: "uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n	uniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n	float x = normal.x, y = normal.y, z = normal.z;\n	vec3 result = shCoefficients[ 0 ] * 0.886227;\n	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n	return result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n	return irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n	vec3 irradiance = ambientLightColor;\n	return irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n	if ( cutoffDistance > 0.0 ) {\n		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n	}\n	return distanceFalloff;\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n	return smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n	struct DirectionalLight {\n		vec3 direction;\n		vec3 color;\n	};\n	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n		light.color = directionalLight.color;\n		light.direction = directionalLight.direction;\n		light.visible = true;\n	}\n#endif\n#if NUM_POINT_LIGHTS > 0\n	struct PointLight {\n		vec3 position;\n		vec3 color;\n		float distance;\n		float decay;\n	};\n	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = pointLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float lightDistance = length( lVector );\n		light.color = pointLight.color;\n		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n		light.visible = ( light.color != vec3( 0.0 ) );\n	}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n	struct SpotLight {\n		vec3 position;\n		vec3 direction;\n		vec3 color;\n		float distance;\n		float decay;\n		float coneCos;\n		float penumbraCos;\n	};\n	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = spotLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float angleCos = dot( light.direction, spotLight.direction );\n		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n		if ( spotAttenuation > 0.0 ) {\n			float lightDistance = length( lVector );\n			light.color = spotLight.color * spotAttenuation;\n			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n			light.visible = ( light.color != vec3( 0.0 ) );\n		} else {\n			light.color = vec3( 0.0 );\n			light.visible = false;\n		}\n	}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n	struct RectAreaLight {\n		vec3 color;\n		vec3 position;\n		vec3 halfWidth;\n		vec3 halfHeight;\n	};\n	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;\n	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n	struct HemisphereLight {\n		vec3 direction;\n		vec3 skyColor;\n		vec3 groundColor;\n	};\n	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n		float dotNL = dot( normal, hemiLight.direction );\n		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n		return irradiance;\n	}\n#endif", lights_toon_fragment: "ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;", lights_toon_pars_fragment: "varying vec3 vViewPosition;\nstruct ToonMaterial {\n	vec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Toon\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon", lights_phong_fragment: "BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;", lights_phong_pars_fragment: "varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n	vec3 diffuseColor;\n	vec3 specularColor;\n	float specularShininess;\n	float specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_BlinnPhong\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong", lights_physical_fragment: "PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n	material.ior = ior;\n	#ifdef USE_SPECULAR\n		float specularIntensityFactor = specularIntensity;\n		vec3 specularColorFactor = specularColor;\n		#ifdef USE_SPECULAR_COLORMAP\n			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n		#endif\n		#ifdef USE_SPECULAR_INTENSITYMAP\n			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n		#endif\n		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n	#else\n		float specularIntensityFactor = 1.0;\n		vec3 specularColorFactor = vec3( 1.0 );\n		material.specularF90 = 1.0;\n	#endif\n	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n	material.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n	material.clearcoat = clearcoat;\n	material.clearcoatRoughness = clearcoatRoughness;\n	material.clearcoatF0 = vec3( 0.04 );\n	material.clearcoatF90 = 1.0;\n	#ifdef USE_CLEARCOATMAP\n		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n	#endif\n	#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n	#endif\n	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n	material.clearcoatRoughness += geometryRoughness;\n	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_DISPERSION\n	material.dispersion = dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	material.iridescence = iridescence;\n	material.iridescenceIOR = iridescenceIOR;\n	#ifdef USE_IRIDESCENCEMAP\n		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n	#endif\n	#ifdef USE_IRIDESCENCE_THICKNESSMAP\n		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n	#else\n		material.iridescenceThickness = iridescenceThicknessMaximum;\n	#endif\n#endif\n#ifdef USE_SHEEN\n	material.sheenColor = sheenColor;\n	#ifdef USE_SHEEN_COLORMAP\n		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n	#endif\n	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	#ifdef USE_ANISOTROPYMAP\n		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n	#else\n		vec2 anisotropyV = anisotropyVector;\n	#endif\n	material.anisotropy = length( anisotropyV );\n	if( material.anisotropy == 0.0 ) {\n		anisotropyV = vec2( 1.0, 0.0 );\n	} else {\n		anisotropyV /= material.anisotropy;\n		material.anisotropy = saturate( material.anisotropy );\n	}\n	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif", lights_physical_pars_fragment: "struct PhysicalMaterial {\n	vec3 diffuseColor;\n	float roughness;\n	vec3 specularColor;\n	float specularF90;\n	float dispersion;\n	#ifdef USE_CLEARCOAT\n		float clearcoat;\n		float clearcoatRoughness;\n		vec3 clearcoatF0;\n		float clearcoatF90;\n	#endif\n	#ifdef USE_IRIDESCENCE\n		float iridescence;\n		float iridescenceIOR;\n		float iridescenceThickness;\n		vec3 iridescenceFresnel;\n		vec3 iridescenceF0;\n	#endif\n	#ifdef USE_SHEEN\n		vec3 sheenColor;\n		float sheenRoughness;\n	#endif\n	#ifdef IOR\n		float ior;\n	#endif\n	#ifdef USE_TRANSMISSION\n		float transmission;\n		float transmissionAlpha;\n		float thickness;\n		float attenuationDistance;\n		vec3 attenuationColor;\n	#endif\n	#ifdef USE_ANISOTROPY\n		float anisotropy;\n		float alphaT;\n		vec3 anisotropyT;\n		vec3 anisotropyB;\n	#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n	float a2 = pow2( alpha );\n	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n	return 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n	float a2 = pow2( alpha );\n	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n	return RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n		float v = 0.5 / ( gv + gl );\n		return saturate(v);\n	}\n	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n		float a2 = alphaT * alphaB;\n		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n		highp float v2 = dot( v, v );\n		float w2 = a2 / v2;\n		return RECIPROCAL_PI * a2 * pow2 ( w2 );\n	}\n#endif\n#ifdef USE_CLEARCOAT\n	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n		vec3 f0 = material.clearcoatF0;\n		float f90 = material.clearcoatF90;\n		float roughness = material.clearcoatRoughness;\n		float alpha = pow2( roughness );\n		vec3 halfDir = normalize( lightDir + viewDir );\n		float dotNL = saturate( dot( normal, lightDir ) );\n		float dotNV = saturate( dot( normal, viewDir ) );\n		float dotNH = saturate( dot( normal, halfDir ) );\n		float dotVH = saturate( dot( viewDir, halfDir ) );\n		vec3 F = F_Schlick( f0, f90, dotVH );\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n		return F * ( V * D );\n	}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n	vec3 f0 = material.specularColor;\n	float f90 = material.specularF90;\n	float roughness = material.roughness;\n	float alpha = pow2( roughness );\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( f0, f90, dotVH );\n	#ifdef USE_IRIDESCENCE\n		F = mix( F, material.iridescenceFresnel, material.iridescence );\n	#endif\n	#ifdef USE_ANISOTROPY\n		float dotTL = dot( material.anisotropyT, lightDir );\n		float dotTV = dot( material.anisotropyT, viewDir );\n		float dotTH = dot( material.anisotropyT, halfDir );\n		float dotBL = dot( material.anisotropyB, lightDir );\n		float dotBV = dot( material.anisotropyB, viewDir );\n		float dotBH = dot( material.anisotropyB, halfDir );\n		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n	#else\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n	#endif\n	return F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n	const float LUT_SIZE = 64.0;\n	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n	const float LUT_BIAS = 0.5 / LUT_SIZE;\n	float dotNV = saturate( dot( N, V ) );\n	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n	uv = uv * LUT_SCALE + LUT_BIAS;\n	return uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n	float l = length( f );\n	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n	float x = dot( v1, v2 );\n	float y = abs( x );\n	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n	float b = 3.4175940 + ( 4.1616724 + y ) * y;\n	float v = a / b;\n	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n	return cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n	vec3 lightNormal = cross( v1, v2 );\n	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n	vec3 T1, T2;\n	T1 = normalize( V - N * dot( V, N ) );\n	T2 = - cross( N, T1 );\n	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n	vec3 coords[ 4 ];\n	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n	coords[ 0 ] = normalize( coords[ 0 ] );\n	coords[ 1 ] = normalize( coords[ 1 ] );\n	coords[ 2 ] = normalize( coords[ 2 ] );\n	coords[ 3 ] = normalize( coords[ 3 ] );\n	vec3 vectorFormFactor = vec3( 0.0 );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n	return vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n	float alpha = pow2( roughness );\n	float invAlpha = 1.0 / alpha;\n	float cos2h = dotNH * dotNH;\n	float sin2h = max( 1.0 - cos2h, 0.0078125 );\n	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float D = D_Charlie( sheenRoughness, dotNH );\n	float V = V_Neubelt( dotNV, dotNL );\n	return sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float r2 = roughness * roughness;\n	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n	return saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n	vec4 r = roughness * c0 + c1;\n	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;\n	return fab;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n	vec2 fab = DFGApprox( normal, viewDir, roughness );\n	return specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n	vec2 fab = DFGApprox( normal, viewDir, roughness );\n	#ifdef USE_IRIDESCENCE\n		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n	#else\n		vec3 Fr = specularColor;\n	#endif\n	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n	float Ess = fab.x + fab.y;\n	float Ems = 1.0 - Ess;\n	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n	singleScatter += FssEss;\n	multiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n		vec3 normal = geometryNormal;\n		vec3 viewDir = geometryViewDir;\n		vec3 position = geometryPosition;\n		vec3 lightPos = rectAreaLight.position;\n		vec3 halfWidth = rectAreaLight.halfWidth;\n		vec3 halfHeight = rectAreaLight.halfHeight;\n		vec3 lightColor = rectAreaLight.color;\n		float roughness = material.roughness;\n		vec3 rectCoords[ 4 ];\n		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n		vec2 uv = LTC_Uv( normal, viewDir, roughness );\n		vec4 t1 = texture2D( ltc_1, uv );\n		vec4 t2 = texture2D( ltc_2, uv );\n		mat3 mInv = mat3(\n			vec3( t1.x, 0, t1.y ),\n			vec3(    0, 1,    0 ),\n			vec3( t1.z, 0, t1.w )\n		);\n		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n	}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	#ifdef USE_CLEARCOAT\n		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n		vec3 ccIrradiance = dotNLcc * directLight.color;\n		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n	#endif\n	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n	#ifdef USE_CLEARCOAT\n		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n	#endif\n	vec3 singleScattering = vec3( 0.0 );\n	vec3 multiScattering = vec3( 0.0 );\n	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n	#ifdef USE_IRIDESCENCE\n		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n	#else\n		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n	#endif\n	vec3 totalScattering = singleScattering + multiScattering;\n	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n	reflectedLight.indirectSpecular += radiance * singleScattering;\n	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct				RE_Direct_Physical\n#define RE_Direct_RectArea		RE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular		RE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}", lights_fragment_begin: "\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n	geometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n	float dotNVi = saturate( dot( normal, geometryViewDir ) );\n	if ( material.iridescenceThickness == 0.0 ) {\n		material.iridescence = 0.0;\n	} else {\n		material.iridescence = saturate( material.iridescence );\n	}\n	if ( material.iridescence > 0.0 ) {\n		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n	}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n	PointLight pointLight;\n	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n		pointLight = pointLights[ i ];\n		getPointLightInfo( pointLight, geometryPosition, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n		pointLightShadow = pointLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n	SpotLight spotLight;\n	vec4 spotColor;\n	vec3 spotLightCoord;\n	bool inSpotLightMap;\n	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n		spotLight = spotLights[ i ];\n		getSpotLightInfo( spotLight, geometryPosition, directLight );\n		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n		#else\n		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#endif\n		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n		#endif\n		#undef SPOT_LIGHT_MAP_INDEX\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		spotLightShadow = spotLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n	DirectionalLight directionalLight;\n	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n		directionalLight = directionalLights[ i ];\n		getDirectionalLightInfo( directionalLight, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n		directionalLightShadow = directionalLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n	RectAreaLight rectAreaLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n		rectAreaLight = rectAreaLights[ i ];\n		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n	vec3 iblIrradiance = vec3( 0.0 );\n	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n	#if defined( USE_LIGHT_PROBES )\n		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n	#endif\n	#if ( NUM_HEMI_LIGHTS > 0 )\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if defined( RE_IndirectSpecular )\n	vec3 radiance = vec3( 0.0 );\n	vec3 clearcoatRadiance = vec3( 0.0 );\n#endif", lights_fragment_maps: "#if defined( RE_IndirectDiffuse )\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n		irradiance += lightMapIrradiance;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n		iblIrradiance += getIBLIrradiance( geometryNormal );\n	#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n	#ifdef USE_ANISOTROPY\n		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n	#else\n		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n	#endif\n	#ifdef USE_CLEARCOAT\n		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n	#endif\n#endif", lights_fragment_end: "#if defined( RE_IndirectDiffuse )\n	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif", logdepthbuf_fragment: "#if defined( USE_LOGDEPTHBUF )\n	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif", logdepthbuf_pars_fragment: "#if defined( USE_LOGDEPTHBUF )\n	uniform float logDepthBufFC;\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif", logdepthbuf_pars_vertex: "#ifdef USE_LOGDEPTHBUF\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif", logdepthbuf_vertex: "#ifdef USE_LOGDEPTHBUF\n	vFragDepth = 1.0 + gl_Position.w;\n	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n#endif", map_fragment: "#ifdef USE_MAP\n	vec4 sampledDiffuseColor = texture2D( map, vMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );\n	#endif\n	diffuseColor *= sampledDiffuseColor;\n#endif", map_pars_fragment: "#ifdef USE_MAP\n	uniform sampler2D map;\n#endif", map_particle_fragment: "#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n	#if defined( USE_POINTS_UV )\n		vec2 uv = vUv;\n	#else\n		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n	#endif\n#endif\n#ifdef USE_MAP\n	diffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif", map_particle_pars_fragment: "#if defined( USE_POINTS_UV )\n	varying vec2 vUv;\n#else\n	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n		uniform mat3 uvTransform;\n	#endif\n#endif\n#ifdef USE_MAP\n	uniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif", metalnessmap_fragment: "float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n	metalnessFactor *= texelMetalness.b;\n#endif", metalnessmap_pars_fragment: "#ifdef USE_METALNESSMAP\n	uniform sampler2D metalnessMap;\n#endif", morphinstance_vertex: "#ifdef USE_INSTANCING_MORPH\n	float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;\n	}\n#endif", morphcolor_vertex: "#if defined( USE_MORPHCOLORS )\n	vColor *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		#if defined( USE_COLOR_ALPHA )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n		#elif defined( USE_COLOR )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n		#endif\n	}\n#endif", morphnormal_vertex: "#ifdef USE_MORPHNORMALS\n	objectNormal *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif", morphtarget_pars_vertex: "#ifdef USE_MORPHTARGETS\n	#ifndef USE_INSTANCING_MORPH\n		uniform float morphTargetBaseInfluence;\n		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	#endif\n	uniform sampler2DArray morphTargetsTexture;\n	uniform ivec2 morphTargetsTextureSize;\n	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n		int y = texelIndex / morphTargetsTextureSize.x;\n		int x = texelIndex - y * morphTargetsTextureSize.x;\n		ivec3 morphUV = ivec3( x, y, morphTargetIndex );\n		return texelFetch( morphTargetsTexture, morphUV, 0 );\n	}\n#endif", morphtarget_vertex: "#ifdef USE_MORPHTARGETS\n	transformed *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif", normal_fragment_begin: "float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n	vec3 fdx = dFdx( vViewPosition );\n	vec3 fdy = dFdy( vViewPosition );\n	vec3 normal = normalize( cross( fdx, fdy ) );\n#else\n	vec3 normal = normalize( vNormal );\n	#ifdef DOUBLE_SIDED\n		normal *= faceDirection;\n	#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n	#ifdef USE_TANGENT\n		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn = getTangentFrame( - vViewPosition, normal,\n		#if defined( USE_NORMALMAP )\n			vNormalMapUv\n		#elif defined( USE_CLEARCOAT_NORMALMAP )\n			vClearcoatNormalMapUv\n		#else\n			vUv\n		#endif\n		);\n	#endif\n	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n		tbn[0] *= faceDirection;\n		tbn[1] *= faceDirection;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	#ifdef USE_TANGENT\n		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n	#endif\n	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n		tbn2[0] *= faceDirection;\n		tbn2[1] *= faceDirection;\n	#endif\n#endif\nvec3 nonPerturbedNormal = normal;", normal_fragment_maps: "#ifdef USE_NORMALMAP_OBJECTSPACE\n	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	#ifdef FLIP_SIDED\n		normal = - normal;\n	#endif\n	#ifdef DOUBLE_SIDED\n		normal = normal * faceDirection;\n	#endif\n	normal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	mapN.xy *= normalScale;\n	normal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif", normal_pars_fragment: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif", normal_pars_vertex: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif", normal_vertex: "#ifndef FLAT_SHADED\n	vNormal = normalize( transformedNormal );\n	#ifdef USE_TANGENT\n		vTangent = normalize( transformedTangent );\n		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n	#endif\n#endif", normalmap_pars_fragment: "#ifdef USE_NORMALMAP\n	uniform sampler2D normalMap;\n	uniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n	uniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n		vec3 q0 = dFdx( eye_pos.xyz );\n		vec3 q1 = dFdy( eye_pos.xyz );\n		vec2 st0 = dFdx( uv.st );\n		vec2 st1 = dFdy( uv.st );\n		vec3 N = surf_norm;\n		vec3 q1perp = cross( q1, N );\n		vec3 q0perp = cross( N, q0 );\n		vec3 T = q1perp * st0.x + q0perp * st1.x;\n		vec3 B = q1perp * st0.y + q0perp * st1.y;\n		float det = max( dot( T, T ), dot( B, B ) );\n		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n		return mat3( T * scale, B * scale, N );\n	}\n#endif", clearcoat_normal_fragment_begin: "#ifdef USE_CLEARCOAT\n	vec3 clearcoatNormal = nonPerturbedNormal;\n#endif", clearcoat_normal_fragment_maps: "#ifdef USE_CLEARCOAT_NORMALMAP\n	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n	clearcoatMapN.xy *= clearcoatNormalScale;\n	clearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif", clearcoat_pars_fragment: "#ifdef USE_CLEARCOATMAP\n	uniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform sampler2D clearcoatNormalMap;\n	uniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform sampler2D clearcoatRoughnessMap;\n#endif", iridescence_pars_fragment: "#ifdef USE_IRIDESCENCEMAP\n	uniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform sampler2D iridescenceThicknessMap;\n#endif", opaque_fragment: "#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );", packing: "vec3 packNormalToRGB( const in vec3 normal ) {\n	return normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n	return 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;\nconst float Inv255 = 1. / 255.;\nconst vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );\nconst vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );\nconst vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );\nconst vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );\nvec4 packDepthToRGBA( const in float v ) {\n	if( v <= 0.0 )\n		return vec4( 0., 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec4( 1., 1., 1., 1. );\n	float vuf;\n	float af = modf( v * PackFactors.a, vuf );\n	float bf = modf( vuf * ShiftRight8, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );\n}\nvec3 packDepthToRGB( const in float v ) {\n	if( v <= 0.0 )\n		return vec3( 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec3( 1., 1., 1. );\n	float vuf;\n	float bf = modf( v * PackFactors.b, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec3( vuf * Inv255, gf * PackUpscale, bf );\n}\nvec2 packDepthToRG( const in float v ) {\n	if( v <= 0.0 )\n		return vec2( 0., 0. );\n	if( v >= 1.0 )\n		return vec2( 1., 1. );\n	float vuf;\n	float gf = modf( v * 256., vuf );\n	return vec2( vuf * Inv255, gf );\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n	return dot( v, UnpackFactors4 );\n}\nfloat unpackRGBToDepth( const in vec3 v ) {\n	return dot( v, UnpackFactors3 );\n}\nfloat unpackRGToDepth( const in vec2 v ) {\n	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;\n}\nvec4 pack2HalfToRGBA( const in vec2 v ) {\n	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( const in vec4 v ) {\n	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	return depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	return ( near * far ) / ( ( far - near ) * depth - far );\n}", premultiplied_alpha_fragment: "#ifdef PREMULTIPLIED_ALPHA\n	gl_FragColor.rgb *= gl_FragColor.a;\n#endif", project_vertex: "vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n	mvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n	mvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;", dithering_fragment: "#ifdef DITHERING\n	gl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif", dithering_pars_fragment: "#ifdef DITHERING\n	vec3 dithering( vec3 color ) {\n		float grid_position = rand( gl_FragCoord.xy );\n		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n		return color + dither_shift_RGB;\n	}\n#endif", roughnessmap_fragment: "float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n	roughnessFactor *= texelRoughness.g;\n#endif", roughnessmap_pars_fragment: "#ifdef USE_ROUGHNESSMAP\n	uniform sampler2D roughnessMap;\n#endif", shadowmap_pars_fragment: "#if NUM_SPOT_LIGHT_COORDS > 0\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n	}\n	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n		return unpackRGBATo2Half( texture2D( shadow, uv ) );\n	}\n	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n		float occlusion = 1.0;\n		vec2 distribution = texture2DDistribution( shadow, uv );\n		float hard_shadow = step( compare , distribution.x );\n		if (hard_shadow != 1.0 ) {\n			float distance = compare - distribution.x ;\n			float variance = max( 0.00000, distribution.y * distribution.y );\n			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n		}\n		return occlusion;\n	}\n	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n		float shadow = 1.0;\n		shadowCoord.xyz /= shadowCoord.w;\n		shadowCoord.z += shadowBias;\n		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n		if ( frustumTest ) {\n		#if defined( SHADOWMAP_TYPE_PCF )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx0 = - texelSize.x * shadowRadius;\n			float dy0 = - texelSize.y * shadowRadius;\n			float dx1 = + texelSize.x * shadowRadius;\n			float dy1 = + texelSize.y * shadowRadius;\n			float dx2 = dx0 / 2.0;\n			float dy2 = dy0 / 2.0;\n			float dx3 = dx1 / 2.0;\n			float dy3 = dy1 / 2.0;\n			shadow = (\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n			) * ( 1.0 / 17.0 );\n		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx = texelSize.x;\n			float dy = texelSize.y;\n			vec2 uv = shadowCoord.xy;\n			vec2 f = fract( uv * shadowMapSize + 0.5 );\n			uv -= f * texelSize;\n			shadow = (\n				texture2DCompare( shadowMap, uv, shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n						  f.x ),\n					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n						  f.x ),\n					 f.y )\n			) * ( 1.0 / 9.0 );\n		#elif defined( SHADOWMAP_TYPE_VSM )\n			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#else\n			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#endif\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n	vec2 cubeToUV( vec3 v, float texelSizeY ) {\n		vec3 absV = abs( v );\n		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n		absV *= scaleToCube;\n		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n		vec2 planar = v.xy;\n		float almostATexel = 1.5 * texelSizeY;\n		float almostOne = 1.0 - almostATexel;\n		if ( absV.z >= almostOne ) {\n			if ( v.z > 0.0 )\n				planar.x = 4.0 - v.x;\n		} else if ( absV.x >= almostOne ) {\n			float signX = sign( v.x );\n			planar.x = v.z * signX + 2.0 * signX;\n		} else if ( absV.y >= almostOne ) {\n			float signY = sign( v.y );\n			planar.x = v.x + 2.0 * signY + 2.0;\n			planar.y = v.z * signY - 2.0;\n		}\n		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n	}\n	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n		float shadow = 1.0;\n		vec3 lightToPosition = shadowCoord.xyz;\n		\n		float lightToPositionLength = length( lightToPosition );\n		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {\n			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;\n			vec3 bd3D = normalize( lightToPosition );\n			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n				shadow = (\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n				) * ( 1.0 / 9.0 );\n			#else\n				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n			#endif\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n#endif", shadowmap_pars_vertex: "#if NUM_SPOT_LIGHT_COORDS > 0\n	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n#endif", shadowmap_vertex: "#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n	vec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n		shadowWorldPosition = worldPosition;\n		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n		#endif\n		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n	}\n	#pragma unroll_loop_end\n#endif", shadowmask_pars_fragment: "float getShadowMask() {\n	float shadow = 1.0;\n	#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n		directionalLight = directionalLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n		spotLight = spotLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n		pointLight = pointLightShadows[ i ];\n		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#endif\n	return shadow;\n}", skinbase_vertex: "#ifdef USE_SKINNING\n	mat4 boneMatX = getBoneMatrix( skinIndex.x );\n	mat4 boneMatY = getBoneMatrix( skinIndex.y );\n	mat4 boneMatZ = getBoneMatrix( skinIndex.z );\n	mat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif", skinning_pars_vertex: "#ifdef USE_SKINNING\n	uniform mat4 bindMatrix;\n	uniform mat4 bindMatrixInverse;\n	uniform highp sampler2D boneTexture;\n	mat4 getBoneMatrix( const in float i ) {\n		int size = textureSize( boneTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n#endif", skinning_vertex: "#ifdef USE_SKINNING\n	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n	vec4 skinned = vec4( 0.0 );\n	skinned += boneMatX * skinVertex * skinWeight.x;\n	skinned += boneMatY * skinVertex * skinWeight.y;\n	skinned += boneMatZ * skinVertex * skinWeight.z;\n	skinned += boneMatW * skinVertex * skinWeight.w;\n	transformed = ( bindMatrixInverse * skinned ).xyz;\n#endif", skinnormal_vertex: "#ifdef USE_SKINNING\n	mat4 skinMatrix = mat4( 0.0 );\n	skinMatrix += skinWeight.x * boneMatX;\n	skinMatrix += skinWeight.y * boneMatY;\n	skinMatrix += skinWeight.z * boneMatZ;\n	skinMatrix += skinWeight.w * boneMatW;\n	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n	#ifdef USE_TANGENT\n		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n	#endif\n#endif", specularmap_fragment: "float specularStrength;\n#ifdef USE_SPECULARMAP\n	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n	specularStrength = texelSpecular.r;\n#else\n	specularStrength = 1.0;\n#endif", specularmap_pars_fragment: "#ifdef USE_SPECULARMAP\n	uniform sampler2D specularMap;\n#endif", tonemapping_fragment: "#if defined( TONE_MAPPING )\n	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif", tonemapping_pars_fragment: "#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n	return saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	return saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 CineonToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	color = max( vec3( 0.0 ), color - 0.004 );\n	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n	return a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n	const mat3 ACESInputMat = mat3(\n		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),\n		vec3( 0.04823, 0.01566, 0.83777 )\n	);\n	const mat3 ACESOutputMat = mat3(\n		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),\n		vec3( -0.07367, -0.00605,  1.07602 )\n	);\n	color *= toneMappingExposure / 0.6;\n	color = ACESInputMat * color;\n	color = RRTAndODTFit( color );\n	color = ACESOutputMat * color;\n	return saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n	vec3( 1.6605, - 0.1246, - 0.0182 ),\n	vec3( - 0.5876, 1.1329, - 0.1006 ),\n	vec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n	vec3( 0.6274, 0.0691, 0.0164 ),\n	vec3( 0.3293, 0.9195, 0.0880 ),\n	vec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n	vec3 x2 = x * x;\n	vec3 x4 = x2 * x2;\n	return + 15.5 * x4 * x2\n		- 40.14 * x4 * x\n		+ 31.96 * x4\n		- 6.868 * x2 * x\n		+ 0.4298 * x2\n		+ 0.1191 * x\n		- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n	const mat3 AgXInsetMatrix = mat3(\n		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n	);\n	const mat3 AgXOutsetMatrix = mat3(\n		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n	);\n	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;\n	color *= toneMappingExposure;\n	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n	color = AgXInsetMatrix * color;\n	color = max( color, 1e-10 );	color = log2( color );\n	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n	color = clamp( color, 0.0, 1.0 );\n	color = agxDefaultContrastApprox( color );\n	color = AgXOutsetMatrix * color;\n	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n	color = clamp( color, 0.0, 1.0 );\n	return color;\n}\nvec3 NeutralToneMapping( vec3 color ) {\n	const float StartCompression = 0.8 - 0.04;\n	const float Desaturation = 0.15;\n	color *= toneMappingExposure;\n	float x = min( color.r, min( color.g, color.b ) );\n	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;\n	color -= offset;\n	float peak = max( color.r, max( color.g, color.b ) );\n	if ( peak < StartCompression ) return color;\n	float d = 1. - StartCompression;\n	float newPeak = 1. - d * d / ( peak + d - StartCompression );\n	color *= newPeak / peak;\n	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );\n	return mix( color, vec3( newPeak ), g );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }", transmission_fragment: "#ifdef USE_TRANSMISSION\n	material.transmission = transmission;\n	material.transmissionAlpha = 1.0;\n	material.thickness = thickness;\n	material.attenuationDistance = attenuationDistance;\n	material.attenuationColor = attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n	#endif\n	vec3 pos = vWorldPosition;\n	vec3 v = normalize( cameraPosition - pos );\n	vec3 n = inverseTransformDirection( normal, viewMatrix );\n	vec4 transmitted = getIBLVolumeRefraction(\n		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,\n		material.attenuationColor, material.attenuationDistance );\n	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif", transmission_pars_fragment: "#ifdef USE_TRANSMISSION\n	uniform float transmission;\n	uniform float thickness;\n	uniform float attenuationDistance;\n	uniform vec3 attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		uniform sampler2D transmissionMap;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		uniform sampler2D thicknessMap;\n	#endif\n	uniform vec2 transmissionSamplerSize;\n	uniform sampler2D transmissionSamplerMap;\n	uniform mat4 modelMatrix;\n	uniform mat4 projectionMatrix;\n	varying vec3 vWorldPosition;\n	float w0( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n	}\n	float w1( float a ) {\n		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n	}\n	float w2( float a ){\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n	}\n	float w3( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * a * a );\n	}\n	float g0( float a ) {\n		return w0( a ) + w1( a );\n	}\n	float g1( float a ) {\n		return w2( a ) + w3( a );\n	}\n	float h0( float a ) {\n		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n	}\n	float h1( float a ) {\n		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n	}\n	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n		uv = uv * texelSize.zw + 0.5;\n		vec2 iuv = floor( uv );\n		vec2 fuv = fract( uv );\n		float g0x = g0( fuv.x );\n		float g1x = g1( fuv.x );\n		float h0x = h0( fuv.x );\n		float h1x = h1( fuv.x );\n		float h0y = h0( fuv.y );\n		float h1y = h1( fuv.y );\n		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n	}\n	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n		vec2 fLodSizeInv = 1.0 / fLodSize;\n		vec2 cLodSizeInv = 1.0 / cLodSize;\n		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n		return mix( fSample, cSample, fract( lod ) );\n	}\n	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n		vec3 modelScale;\n		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n		return normalize( refractionVector ) * thickness * modelScale;\n	}\n	float applyIorToRoughness( const in float roughness, const in float ior ) {\n		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n	}\n	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n	}\n	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n		if ( isinf( attenuationDistance ) ) {\n			return vec3( 1.0 );\n		} else {\n			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;\n		}\n	}\n	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,\n		const in vec3 attenuationColor, const in float attenuationDistance ) {\n		vec4 transmittedLight;\n		vec3 transmittance;\n		#ifdef USE_DISPERSION\n			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;\n			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );\n			for ( int i = 0; i < 3; i ++ ) {\n				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );\n				vec3 refractedRayExit = position + transmissionRay;\n		\n				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n				vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n				refractionCoords += 1.0;\n				refractionCoords /= 2.0;\n		\n				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );\n				transmittedLight[ i ] = transmissionSample[ i ];\n				transmittedLight.a += transmissionSample.a;\n				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];\n			}\n			transmittedLight.a /= 3.0;\n		\n		#else\n		\n			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n			vec3 refractedRayExit = position + transmissionRay;\n			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n			vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n			refractionCoords += 1.0;\n			refractionCoords /= 2.0;\n			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n		\n		#endif\n		vec3 attenuatedColor = transmittance * transmittedLight.rgb;\n		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n	}\n#endif", uv_pars_fragment: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif", uv_pars_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	uniform mat3 mapTransform;\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform mat3 alphaMapTransform;\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	uniform mat3 lightMapTransform;\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	uniform mat3 aoMapTransform;\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	uniform mat3 bumpMapTransform;\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	uniform mat3 normalMapTransform;\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	uniform mat3 displacementMapTransform;\n	varying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	uniform mat3 emissiveMapTransform;\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	uniform mat3 metalnessMapTransform;\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	uniform mat3 roughnessMapTransform;\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	uniform mat3 anisotropyMapTransform;\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	uniform mat3 clearcoatMapTransform;\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform mat3 clearcoatNormalMapTransform;\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform mat3 clearcoatRoughnessMapTransform;\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	uniform mat3 sheenColorMapTransform;\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	uniform mat3 sheenRoughnessMapTransform;\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	uniform mat3 iridescenceMapTransform;\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform mat3 iridescenceThicknessMapTransform;\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	uniform mat3 specularMapTransform;\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	uniform mat3 specularColorMapTransform;\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	uniform mat3 specularIntensityMapTransform;\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif", uv_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	vUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif", worldpos_vertex: "#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n	vec4 worldPosition = vec4( transformed, 1.0 );\n	#ifdef USE_BATCHING\n		worldPosition = batchingMatrix * worldPosition;\n	#endif\n	#ifdef USE_INSTANCING\n		worldPosition = instanceMatrix * worldPosition;\n	#endif\n	worldPosition = modelMatrix * worldPosition;\n#endif", background_vert: "varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	gl_Position = vec4( position.xy, 1.0, 1.0 );\n}", background_frag: "uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n	vec4 texColor = texture2D( t2D, vUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}", backgroundCube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}", backgroundCube_frag: "#ifdef ENVMAP_TYPE_CUBE\n	uniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n	uniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nuniform mat3 backgroundRotation;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n	#elif defined( ENVMAP_TYPE_CUBE_UV )\n		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );\n	#else\n		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}", cube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}", cube_frag: "uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n	gl_FragColor = texColor;\n	gl_FragColor.a *= opacity;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}", depth_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vHighPrecisionZW = gl_Position.zw;\n}", depth_frag: "#if DEPTH_PACKING == 3200\n	uniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#if DEPTH_PACKING == 3200\n		diffuseColor.a = opacity;\n	#endif\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <logdepthbuf_fragment>\n	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n	#if DEPTH_PACKING == 3200\n		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n	#elif DEPTH_PACKING == 3201\n		gl_FragColor = packDepthToRGBA( fragCoordZ );\n	#elif DEPTH_PACKING == 3202\n		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );\n	#elif DEPTH_PACKING == 3203\n		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );\n	#endif\n}", distanceRGBA_vert: "#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <worldpos_vertex>\n	#include <clipping_planes_vertex>\n	vWorldPosition = worldPosition.xyz;\n}", distanceRGBA_frag: "#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	float dist = length( vWorldPosition - referencePosition );\n	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n	dist = saturate( dist );\n	gl_FragColor = packDepthToRGBA( dist );\n}", equirect_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n}", equirect_frag: "uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vec3 direction = normalize( vWorldDirection );\n	vec2 sampleUV = equirectUv( direction );\n	gl_FragColor = texture2D( tEquirect, sampleUV );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}", linedashed_vert: "uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	vLineDistance = scale * lineDistance;\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}", linedashed_frag: "uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	if ( mod( vLineDistance, totalSize ) > dashSize ) {\n		discard;\n	}\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}", meshbasic_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinbase_vertex>\n		#include <skinnormal_vertex>\n		#include <defaultnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <fog_vertex>\n}", meshbasic_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n	#else\n		reflectedLight.indirectDiffuse += vec3( 1.0 );\n	#endif\n	#include <aomap_fragment>\n	reflectedLight.indirectDiffuse *= diffuseColor.rgb;\n	vec3 outgoingLight = reflectedLight.indirectDiffuse;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshlambert_vert: "#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}", meshlambert_frag: "#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_lambert_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshmatcap_vert: "#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n	vViewPosition = - mvPosition.xyz;\n}", meshmatcap_frag: "#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	vec3 viewDir = normalize( vViewPosition );\n	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n	vec3 y = cross( viewDir, x );\n	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n	#ifdef USE_MATCAP\n		vec4 matcapColor = texture2D( matcap, uv );\n	#else\n		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n	#endif\n	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshnormal_vert: "#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	vViewPosition = - mvPosition.xyz;\n#endif\n}", meshnormal_frag: "#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );\n	#ifdef OPAQUE\n		gl_FragColor.a = 1.0;\n	#endif\n}", meshphong_vert: "#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}", meshphong_frag: "#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_phong_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshphysical_vert: "#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n	varying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n	vWorldPosition = worldPosition.xyz;\n#endif\n}", meshphysical_frag: "#define STANDARD\n#ifdef PHYSICAL\n	#define IOR\n	#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n	uniform float ior;\n#endif\n#ifdef USE_SPECULAR\n	uniform float specularIntensity;\n	uniform vec3 specularColor;\n	#ifdef USE_SPECULAR_COLORMAP\n		uniform sampler2D specularColorMap;\n	#endif\n	#ifdef USE_SPECULAR_INTENSITYMAP\n		uniform sampler2D specularIntensityMap;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT\n	uniform float clearcoat;\n	uniform float clearcoatRoughness;\n#endif\n#ifdef USE_DISPERSION\n	uniform float dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	uniform float iridescence;\n	uniform float iridescenceIOR;\n	uniform float iridescenceThicknessMinimum;\n	uniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n	uniform vec3 sheenColor;\n	uniform float sheenRoughness;\n	#ifdef USE_SHEEN_COLORMAP\n		uniform sampler2D sheenColorMap;\n	#endif\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		uniform sampler2D sheenRoughnessMap;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	uniform vec2 anisotropyVector;\n	#ifdef USE_ANISOTROPYMAP\n		uniform sampler2D anisotropyMap;\n	#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <roughnessmap_fragment>\n	#include <metalnessmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <clearcoat_normal_fragment_begin>\n	#include <clearcoat_normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_physical_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n	#include <transmission_fragment>\n	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n	#ifdef USE_SHEEN\n		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n	#endif\n	#ifdef USE_CLEARCOAT\n		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n	#endif\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshtoon_vert: "#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}", meshtoon_frag: "#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_toon_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", points_vert: "uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n	varying vec2 vUv;\n	uniform mat3 uvTransform;\n#endif\nvoid main() {\n	#ifdef USE_POINTS_UV\n		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	#endif\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	gl_PointSize = size;\n	#ifdef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n	#endif\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <fog_vertex>\n}", points_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_particle_fragment>\n	#include <color_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}", shadow_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}", shadow_frag: "uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n	#include <logdepthbuf_fragment>\n	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}", sprite_vert: "uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	vec4 mvPosition = modelViewMatrix[ 3 ];\n	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );\n	#ifndef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) scale *= - mvPosition.z;\n	#endif\n	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n	vec2 rotatedPosition;\n	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n	mvPosition.xy += rotatedPosition;\n	gl_Position = projectionMatrix * mvPosition;\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}", sprite_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}" };
  var da = { common: { diffuse: { value: new Kr(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Kn() }, alphaMap: { value: null }, alphaMapTransform: { value: new Kn() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Kn() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new Kn() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Kn() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Kn() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new Kn() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Kn() }, normalScale: { value: new Jn(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Kn() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Kn() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Kn() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Kn() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new Kr(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new Kr(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Kn() }, alphaTest: { value: 0 }, uvTransform: { value: new Kn() } }, sprite: { diffuse: { value: new Kr(16777215) }, opacity: { value: 1 }, center: { value: new Jn(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Kn() }, alphaMap: { value: null }, alphaMapTransform: { value: new Kn() }, alphaTest: { value: 0 } } };
  var pa = { basic: { uniforms: Hs([da.common, da.specularmap, da.envmap, da.aomap, da.lightmap, da.fog]), vertexShader: ua.meshbasic_vert, fragmentShader: ua.meshbasic_frag }, lambert: { uniforms: Hs([da.common, da.specularmap, da.envmap, da.aomap, da.lightmap, da.emissivemap, da.bumpmap, da.normalmap, da.displacementmap, da.fog, da.lights, { emissive: { value: new Kr(0) } }]), vertexShader: ua.meshlambert_vert, fragmentShader: ua.meshlambert_frag }, phong: { uniforms: Hs([da.common, da.specularmap, da.envmap, da.aomap, da.lightmap, da.emissivemap, da.bumpmap, da.normalmap, da.displacementmap, da.fog, da.lights, { emissive: { value: new Kr(0) }, specular: { value: new Kr(1118481) }, shininess: { value: 30 } }]), vertexShader: ua.meshphong_vert, fragmentShader: ua.meshphong_frag }, standard: { uniforms: Hs([da.common, da.envmap, da.aomap, da.lightmap, da.emissivemap, da.bumpmap, da.normalmap, da.displacementmap, da.roughnessmap, da.metalnessmap, da.fog, da.lights, { emissive: { value: new Kr(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: ua.meshphysical_vert, fragmentShader: ua.meshphysical_frag }, toon: { uniforms: Hs([da.common, da.aomap, da.lightmap, da.emissivemap, da.bumpmap, da.normalmap, da.displacementmap, da.gradientmap, da.fog, da.lights, { emissive: { value: new Kr(0) } }]), vertexShader: ua.meshtoon_vert, fragmentShader: ua.meshtoon_frag }, matcap: { uniforms: Hs([da.common, da.bumpmap, da.normalmap, da.displacementmap, da.fog, { matcap: { value: null } }]), vertexShader: ua.meshmatcap_vert, fragmentShader: ua.meshmatcap_frag }, points: { uniforms: Hs([da.points, da.fog]), vertexShader: ua.points_vert, fragmentShader: ua.points_frag }, dashed: { uniforms: Hs([da.common, da.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: ua.linedashed_vert, fragmentShader: ua.linedashed_frag }, depth: { uniforms: Hs([da.common, da.displacementmap]), vertexShader: ua.depth_vert, fragmentShader: ua.depth_frag }, normal: { uniforms: Hs([da.common, da.bumpmap, da.normalmap, da.displacementmap, { opacity: { value: 1 } }]), vertexShader: ua.meshnormal_vert, fragmentShader: ua.meshnormal_frag }, sprite: { uniforms: Hs([da.sprite, da.fog]), vertexShader: ua.sprite_vert, fragmentShader: ua.sprite_frag }, background: { uniforms: { uvTransform: { value: new Kn() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: ua.background_vert, fragmentShader: ua.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new Kn() } }, vertexShader: ua.backgroundCube_vert, fragmentShader: ua.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: ua.cube_vert, fragmentShader: ua.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: ua.equirect_vert, fragmentShader: ua.equirect_frag }, distanceRGBA: { uniforms: Hs([da.common, da.displacementmap, { referencePosition: { value: new Ci() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: ua.distanceRGBA_vert, fragmentShader: ua.distanceRGBA_frag }, shadow: { uniforms: Hs([da.lights, da.fog, { color: { value: new Kr(0) }, opacity: { value: 1 } }]), vertexShader: ua.shadow_vert, fragmentShader: ua.shadow_frag } };
  pa.physical = { uniforms: Hs([pa.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Kn() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Kn() }, clearcoatNormalScale: { value: new Jn(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Kn() }, dispersion: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Kn() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Kn() }, sheen: { value: 0 }, sheenColor: { value: new Kr(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Kn() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Kn() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new Kn() }, transmissionSamplerSize: { value: new Jn() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Kn() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new Kr(0) }, specularColor: { value: new Kr(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Kn() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Kn() }, anisotropyVector: { value: new Jn() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Kn() } }]), vertexShader: ua.meshphysical_vert, fragmentShader: ua.meshphysical_frag };
  var ma = { r: 0, b: 0, g: 0 };
  var fa = new fr();
  var ga = new sr();
  function va(t2, e2, n2, i, r, s, a) {
    const o = new Kr(0);
    let l, c, h = true === s ? 0 : 1, u2 = null, d2 = 0, p2 = null;
    function m(t3) {
      let i2 = true === t3.isScene ? t3.background : null;
      if (i2 && i2.isTexture) {
        i2 = (t3.backgroundBlurriness > 0 ? n2 : e2).get(i2);
      }
      return i2;
    }
    function f(e3, n3) {
      e3.getRGB(ma, Gs(t2)), i.buffers.color.setClear(ma.r, ma.g, ma.b, n3, a);
    }
    return { getClearColor: function() {
      return o;
    }, setClearColor: function(t3, e3 = 1) {
      o.set(t3), h = e3, f(o, h);
    }, getClearAlpha: function() {
      return h;
    }, setClearAlpha: function(t3) {
      h = t3, f(o, h);
    }, render: function(e3) {
      let n3 = false;
      const r2 = m(e3);
      null === r2 ? f(o, h) : r2 && r2.isColor && (f(r2, 1), n3 = true);
      const s2 = t2.xr.getEnvironmentBlendMode();
      "additive" === s2 ? i.buffers.color.setClear(0, 0, 0, 1, a) : "alpha-blend" === s2 && i.buffers.color.setClear(0, 0, 0, 0, a), (t2.autoClear || n3) && (i.buffers.depth.setTest(true), i.buffers.depth.setMask(true), i.buffers.color.setMask(true), t2.clear(t2.autoClearColor, t2.autoClearDepth, t2.autoClearStencil));
    }, addToRenderList: function(e3, n3) {
      const i2 = m(n3);
      i2 && (i2.isCubeTexture || i2.mapping === dt) ? (void 0 === c && (c = new Bs(new ks(1, 1, 1), new Xs({ name: "BackgroundCubeMaterial", uniforms: Vs(pa.backgroundCube.uniforms), vertexShader: pa.backgroundCube.vertexShader, fragmentShader: pa.backgroundCube.fragmentShader, side: 1, depthTest: false, depthWrite: false, fog: false })), c.geometry.deleteAttribute("normal"), c.geometry.deleteAttribute("uv"), c.onBeforeRender = function(t3, e4, n4) {
        this.matrixWorld.copyPosition(n4.matrixWorld);
      }, Object.defineProperty(c.material, "envMap", { get: function() {
        return this.uniforms.envMap.value;
      } }), r.update(c)), fa.copy(n3.backgroundRotation), fa.x *= -1, fa.y *= -1, fa.z *= -1, i2.isCubeTexture && false === i2.isRenderTargetTexture && (fa.y *= -1, fa.z *= -1), c.material.uniforms.envMap.value = i2, c.material.uniforms.flipEnvMap.value = i2.isCubeTexture && false === i2.isRenderTargetTexture ? -1 : 1, c.material.uniforms.backgroundBlurriness.value = n3.backgroundBlurriness, c.material.uniforms.backgroundIntensity.value = n3.backgroundIntensity, c.material.uniforms.backgroundRotation.value.setFromMatrix4(ga.makeRotationFromEuler(fa)), c.material.toneMapped = ai.getTransfer(i2.colorSpace) !== Qe, u2 === i2 && d2 === i2.version && p2 === t2.toneMapping || (c.material.needsUpdate = true, u2 = i2, d2 = i2.version, p2 = t2.toneMapping), c.layers.enableAll(), e3.unshift(c, c.geometry, c.material, 0, 0, null)) : i2 && i2.isTexture && (void 0 === l && (l = new Bs(new ha(2, 2), new Xs({ name: "BackgroundMaterial", uniforms: Vs(pa.background.uniforms), vertexShader: pa.background.vertexShader, fragmentShader: pa.background.fragmentShader, side: 0, depthTest: false, depthWrite: false, fog: false })), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", { get: function() {
        return this.uniforms.t2D.value;
      } }), r.update(l)), l.material.uniforms.t2D.value = i2, l.material.uniforms.backgroundIntensity.value = n3.backgroundIntensity, l.material.toneMapped = ai.getTransfer(i2.colorSpace) !== Qe, true === i2.matrixAutoUpdate && i2.updateMatrix(), l.material.uniforms.uvTransform.value.copy(i2.matrix), u2 === i2 && d2 === i2.version && p2 === t2.toneMapping || (l.material.needsUpdate = true, u2 = i2, d2 = i2.version, p2 = t2.toneMapping), l.layers.enableAll(), e3.unshift(l, l.geometry, l.material, 0, 0, null));
    } };
  }
  function _a(t2, e2) {
    const n2 = t2.getParameter(t2.MAX_VERTEX_ATTRIBS), i = {}, r = c(null);
    let s = r, a = false;
    function o(e3) {
      return t2.bindVertexArray(e3);
    }
    function l(e3) {
      return t2.deleteVertexArray(e3);
    }
    function c(t3) {
      const e3 = [], i2 = [], r2 = [];
      for (let t4 = 0; t4 < n2; t4++) e3[t4] = 0, i2[t4] = 0, r2[t4] = 0;
      return { geometry: null, program: null, wireframe: false, newAttributes: e3, enabledAttributes: i2, attributeDivisors: r2, object: t3, attributes: {}, index: null };
    }
    function h() {
      const t3 = s.newAttributes;
      for (let e3 = 0, n3 = t3.length; e3 < n3; e3++) t3[e3] = 0;
    }
    function u2(t3) {
      d2(t3, 0);
    }
    function d2(e3, n3) {
      const i2 = s.newAttributes, r2 = s.enabledAttributes, a2 = s.attributeDivisors;
      i2[e3] = 1, 0 === r2[e3] && (t2.enableVertexAttribArray(e3), r2[e3] = 1), a2[e3] !== n3 && (t2.vertexAttribDivisor(e3, n3), a2[e3] = n3);
    }
    function p2() {
      const e3 = s.newAttributes, n3 = s.enabledAttributes;
      for (let i2 = 0, r2 = n3.length; i2 < r2; i2++) n3[i2] !== e3[i2] && (t2.disableVertexAttribArray(i2), n3[i2] = 0);
    }
    function m(e3, n3, i2, r2, s2, a2, o2) {
      true === o2 ? t2.vertexAttribIPointer(e3, n3, i2, s2, a2) : t2.vertexAttribPointer(e3, n3, i2, r2, s2, a2);
    }
    function f() {
      g2(), a = true, s !== r && (s = r, o(s.object));
    }
    function g2() {
      r.geometry = null, r.program = null, r.wireframe = false;
    }
    return { setup: function(n3, r2, l2, f2, g3) {
      let v = false;
      const _ = (function(e3, n4, r3) {
        const s2 = true === r3.wireframe;
        let a2 = i[e3.id];
        void 0 === a2 && (a2 = {}, i[e3.id] = a2);
        let o2 = a2[n4.id];
        void 0 === o2 && (o2 = {}, a2[n4.id] = o2);
        let l3 = o2[s2];
        void 0 === l3 && (l3 = c(t2.createVertexArray()), o2[s2] = l3);
        return l3;
      })(f2, l2, r2);
      s !== _ && (s = _, o(s.object)), v = (function(t3, e3, n4, i2) {
        const r3 = s.attributes, a2 = e3.attributes;
        let o2 = 0;
        const l3 = n4.getAttributes();
        for (const e4 in l3) {
          if (l3[e4].location >= 0) {
            const n5 = r3[e4];
            let i3 = a2[e4];
            if (void 0 === i3 && ("instanceMatrix" === e4 && t3.instanceMatrix && (i3 = t3.instanceMatrix), "instanceColor" === e4 && t3.instanceColor && (i3 = t3.instanceColor)), void 0 === n5) return true;
            if (n5.attribute !== i3) return true;
            if (i3 && n5.data !== i3.data) return true;
            o2++;
          }
        }
        return s.attributesNum !== o2 || s.index !== i2;
      })(n3, f2, l2, g3), v && (function(t3, e3, n4, i2) {
        const r3 = {}, a2 = e3.attributes;
        let o2 = 0;
        const l3 = n4.getAttributes();
        for (const e4 in l3) {
          if (l3[e4].location >= 0) {
            let n5 = a2[e4];
            void 0 === n5 && ("instanceMatrix" === e4 && t3.instanceMatrix && (n5 = t3.instanceMatrix), "instanceColor" === e4 && t3.instanceColor && (n5 = t3.instanceColor));
            const i3 = {};
            i3.attribute = n5, n5 && n5.data && (i3.data = n5.data), r3[e4] = i3, o2++;
          }
        }
        s.attributes = r3, s.attributesNum = o2, s.index = i2;
      })(n3, f2, l2, g3), null !== g3 && e2.update(g3, t2.ELEMENT_ARRAY_BUFFER), (v || a) && (a = false, (function(n4, i2, r3, s2) {
        h();
        const a2 = s2.attributes, o2 = r3.getAttributes(), l3 = i2.defaultAttributeValues;
        for (const i3 in o2) {
          const r4 = o2[i3];
          if (r4.location >= 0) {
            let o3 = a2[i3];
            if (void 0 === o3 && ("instanceMatrix" === i3 && n4.instanceMatrix && (o3 = n4.instanceMatrix), "instanceColor" === i3 && n4.instanceColor && (o3 = n4.instanceColor)), void 0 !== o3) {
              const i4 = o3.normalized, a3 = o3.itemSize, l4 = e2.get(o3);
              if (void 0 === l4) continue;
              const c2 = l4.buffer, h2 = l4.type, p3 = l4.bytesPerElement, f3 = h2 === t2.INT || h2 === t2.UNSIGNED_INT || o3.gpuType === It;
              if (o3.isInterleavedBufferAttribute) {
                const e3 = o3.data, l5 = e3.stride, g4 = o3.offset;
                if (e3.isInstancedInterleavedBuffer) {
                  for (let t3 = 0; t3 < r4.locationSize; t3++) d2(r4.location + t3, e3.meshPerAttribute);
                  true !== n4.isInstancedMesh && void 0 === s2._maxInstanceCount && (s2._maxInstanceCount = e3.meshPerAttribute * e3.count);
                } else for (let t3 = 0; t3 < r4.locationSize; t3++) u2(r4.location + t3);
                t2.bindBuffer(t2.ARRAY_BUFFER, c2);
                for (let t3 = 0; t3 < r4.locationSize; t3++) m(r4.location + t3, a3 / r4.locationSize, h2, i4, l5 * p3, (g4 + a3 / r4.locationSize * t3) * p3, f3);
              } else {
                if (o3.isInstancedBufferAttribute) {
                  for (let t3 = 0; t3 < r4.locationSize; t3++) d2(r4.location + t3, o3.meshPerAttribute);
                  true !== n4.isInstancedMesh && void 0 === s2._maxInstanceCount && (s2._maxInstanceCount = o3.meshPerAttribute * o3.count);
                } else for (let t3 = 0; t3 < r4.locationSize; t3++) u2(r4.location + t3);
                t2.bindBuffer(t2.ARRAY_BUFFER, c2);
                for (let t3 = 0; t3 < r4.locationSize; t3++) m(r4.location + t3, a3 / r4.locationSize, h2, i4, a3 * p3, a3 / r4.locationSize * t3 * p3, f3);
              }
            } else if (void 0 !== l3) {
              const e3 = l3[i3];
              if (void 0 !== e3) switch (e3.length) {
                case 2:
                  t2.vertexAttrib2fv(r4.location, e3);
                  break;
                case 3:
                  t2.vertexAttrib3fv(r4.location, e3);
                  break;
                case 4:
                  t2.vertexAttrib4fv(r4.location, e3);
                  break;
                default:
                  t2.vertexAttrib1fv(r4.location, e3);
              }
            }
          }
        }
        p2();
      })(n3, r2, l2, f2), null !== g3 && t2.bindBuffer(t2.ELEMENT_ARRAY_BUFFER, e2.get(g3).buffer));
    }, reset: f, resetDefaultState: g2, dispose: function() {
      f();
      for (const t3 in i) {
        const e3 = i[t3];
        for (const t4 in e3) {
          const n3 = e3[t4];
          for (const t5 in n3) l(n3[t5].object), delete n3[t5];
          delete e3[t4];
        }
        delete i[t3];
      }
    }, releaseStatesOfGeometry: function(t3) {
      if (void 0 === i[t3.id]) return;
      const e3 = i[t3.id];
      for (const t4 in e3) {
        const n3 = e3[t4];
        for (const t5 in n3) l(n3[t5].object), delete n3[t5];
        delete e3[t4];
      }
      delete i[t3.id];
    }, releaseStatesOfProgram: function(t3) {
      for (const e3 in i) {
        const n3 = i[e3];
        if (void 0 === n3[t3.id]) continue;
        const r2 = n3[t3.id];
        for (const t4 in r2) l(r2[t4].object), delete r2[t4];
        delete n3[t3.id];
      }
    }, initAttributes: h, enableAttribute: u2, disableUnusedAttributes: p2 };
  }
  function xa(t2, e2, n2) {
    let i;
    function r(e3, r2, s) {
      0 !== s && (t2.drawArraysInstanced(i, e3, r2, s), n2.update(r2, i, s));
    }
    this.setMode = function(t3) {
      i = t3;
    }, this.render = function(e3, r2) {
      t2.drawArrays(i, e3, r2), n2.update(r2, i, 1);
    }, this.renderInstances = r, this.renderMultiDraw = function(t3, r2, s) {
      if (0 === s) return;
      e2.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i, t3, 0, r2, 0, s);
      let a = 0;
      for (let t4 = 0; t4 < s; t4++) a += r2[t4];
      n2.update(a, i, 1);
    }, this.renderMultiDrawInstances = function(t3, s, a, o) {
      if (0 === a) return;
      const l = e2.get("WEBGL_multi_draw");
      if (null === l) for (let e3 = 0; e3 < t3.length; e3++) r(t3[e3], s[e3], o[e3]);
      else {
        l.multiDrawArraysInstancedWEBGL(i, t3, 0, s, 0, o, 0, a);
        let e3 = 0;
        for (let t4 = 0; t4 < a; t4++) e3 += s[t4] * o[t4];
        n2.update(e3, i, 1);
      }
    };
  }
  function ya(t2, e2, n2, i) {
    let r;
    function s(e3) {
      if ("highp" === e3) {
        if (t2.getShaderPrecisionFormat(t2.VERTEX_SHADER, t2.HIGH_FLOAT).precision > 0 && t2.getShaderPrecisionFormat(t2.FRAGMENT_SHADER, t2.HIGH_FLOAT).precision > 0) return "highp";
        e3 = "mediump";
      }
      return "mediump" === e3 && t2.getShaderPrecisionFormat(t2.VERTEX_SHADER, t2.MEDIUM_FLOAT).precision > 0 && t2.getShaderPrecisionFormat(t2.FRAGMENT_SHADER, t2.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
    }
    let a = void 0 !== n2.precision ? n2.precision : "highp";
    const o = s(a);
    o !== a && (console.warn("THREE.WebGLRenderer:", a, "not supported, using", o, "instead."), a = o);
    const l = true === n2.logarithmicDepthBuffer, c = true === n2.reverseDepthBuffer && e2.has("EXT_clip_control"), h = t2.getParameter(t2.MAX_TEXTURE_IMAGE_UNITS), u2 = t2.getParameter(t2.MAX_VERTEX_TEXTURE_IMAGE_UNITS);
    return { isWebGL2: true, getMaxAnisotropy: function() {
      if (void 0 !== r) return r;
      if (true === e2.has("EXT_texture_filter_anisotropic")) {
        const n3 = e2.get("EXT_texture_filter_anisotropic");
        r = t2.getParameter(n3.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else r = 0;
      return r;
    }, getMaxPrecision: s, textureFormatReadable: function(e3) {
      return e3 === kt || i.convert(e3) === t2.getParameter(t2.IMPLEMENTATION_COLOR_READ_FORMAT);
    }, textureTypeReadable: function(n3) {
      const r2 = n3 === Ut && (e2.has("EXT_color_buffer_half_float") || e2.has("EXT_color_buffer_float"));
      return !(n3 !== Et && i.convert(n3) !== t2.getParameter(t2.IMPLEMENTATION_COLOR_READ_TYPE) && n3 !== Lt && !r2);
    }, precision: a, logarithmicDepthBuffer: l, reverseDepthBuffer: c, maxTextures: h, maxVertexTextures: u2, maxTextureSize: t2.getParameter(t2.MAX_TEXTURE_SIZE), maxCubemapSize: t2.getParameter(t2.MAX_CUBE_MAP_TEXTURE_SIZE), maxAttributes: t2.getParameter(t2.MAX_VERTEX_ATTRIBS), maxVertexUniforms: t2.getParameter(t2.MAX_VERTEX_UNIFORM_VECTORS), maxVaryings: t2.getParameter(t2.MAX_VARYING_VECTORS), maxFragmentUniforms: t2.getParameter(t2.MAX_FRAGMENT_UNIFORM_VECTORS), vertexTextures: u2 > 0, maxSamples: t2.getParameter(t2.MAX_SAMPLES) };
  }
  function Ma(t2) {
    const e2 = this;
    let n2 = null, i = 0, r = false, s = false;
    const a = new ra(), o = new Kn(), l = { value: null, needsUpdate: false };
    function c(t3, n3, i2, r2) {
      const s2 = null !== t3 ? t3.length : 0;
      let c2 = null;
      if (0 !== s2) {
        if (c2 = l.value, true !== r2 || null === c2) {
          const e3 = i2 + 4 * s2, r3 = n3.matrixWorldInverse;
          o.getNormalMatrix(r3), (null === c2 || c2.length < e3) && (c2 = new Float32Array(e3));
          for (let e4 = 0, n4 = i2; e4 !== s2; ++e4, n4 += 4) a.copy(t3[e4]).applyMatrix4(r3, o), a.normal.toArray(c2, n4), c2[n4 + 3] = a.constant;
        }
        l.value = c2, l.needsUpdate = true;
      }
      return e2.numPlanes = s2, e2.numIntersection = 0, c2;
    }
    this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(t3, e3) {
      const n3 = 0 !== t3.length || e3 || 0 !== i || r;
      return r = e3, i = t3.length, n3;
    }, this.beginShadows = function() {
      s = true, c(null);
    }, this.endShadows = function() {
      s = false;
    }, this.setGlobalState = function(t3, e3) {
      n2 = c(t3, e3, 0);
    }, this.setState = function(a2, o2, h) {
      const u2 = a2.clippingPlanes, d2 = a2.clipIntersection, p2 = a2.clipShadows, m = t2.get(a2);
      if (!r || null === u2 || 0 === u2.length || s && !p2) s ? c(null) : (function() {
        l.value !== n2 && (l.value = n2, l.needsUpdate = i > 0);
        e2.numPlanes = i, e2.numIntersection = 0;
      })();
      else {
        const t3 = s ? 0 : i, e3 = 4 * t3;
        let r2 = m.clippingState || null;
        l.value = r2, r2 = c(u2, o2, e3, h);
        for (let t4 = 0; t4 !== e3; ++t4) r2[t4] = n2[t4];
        m.clippingState = r2, this.numIntersection = d2 ? this.numPlanes : 0, this.numPlanes += t3;
      }
    };
  }
  function Sa(t2) {
    let e2 = /* @__PURE__ */ new WeakMap();
    function n2(t3, e3) {
      return e3 === ht ? t3.mapping = lt : e3 === ut && (t3.mapping = ct), t3;
    }
    function i(t3) {
      const n3 = t3.target;
      n3.removeEventListener("dispose", i);
      const r = e2.get(n3);
      void 0 !== r && (e2.delete(n3), r.dispose());
    }
    return { get: function(r) {
      if (r && r.isTexture) {
        const s = r.mapping;
        if (s === ht || s === ut) {
          if (e2.has(r)) {
            return n2(e2.get(r).texture, r.mapping);
          }
          {
            const s2 = r.image;
            if (s2 && s2.height > 0) {
              const a = new ta(s2.height);
              return a.fromEquirectangularTexture(t2, r), e2.set(r, a), r.addEventListener("dispose", i), n2(a.texture, r.mapping);
            }
            return null;
          }
        }
      }
      return r;
    }, dispose: function() {
      e2 = /* @__PURE__ */ new WeakMap();
    } };
  }
  var ba = class extends js {
    constructor(t2 = -1, e2 = 1, n2 = 1, i = -1, r = 0.1, s = 2e3) {
      super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t2, this.right = e2, this.top = n2, this.bottom = i, this.near = r, this.far = s, this.updateProjectionMatrix();
    }
    copy(t2, e2) {
      return super.copy(t2, e2), this.left = t2.left, this.right = t2.right, this.top = t2.top, this.bottom = t2.bottom, this.near = t2.near, this.far = t2.far, this.zoom = t2.zoom, this.view = null === t2.view ? null : Object.assign({}, t2.view), this;
    }
    setViewOffset(t2, e2, n2, i, r, s) {
      null === this.view && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = t2, this.view.fullHeight = e2, this.view.offsetX = n2, this.view.offsetY = i, this.view.width = r, this.view.height = s, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      null !== this.view && (this.view.enabled = false), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      const t2 = (this.right - this.left) / (2 * this.zoom), e2 = (this.top - this.bottom) / (2 * this.zoom), n2 = (this.right + this.left) / 2, i = (this.top + this.bottom) / 2;
      let r = n2 - t2, s = n2 + t2, a = i + e2, o = i - e2;
      if (null !== this.view && this.view.enabled) {
        const t3 = (this.right - this.left) / this.view.fullWidth / this.zoom, e3 = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        r += t3 * this.view.offsetX, s = r + t3 * this.view.width, a -= e3 * this.view.offsetY, o = a - e3 * this.view.height;
      }
      this.projectionMatrix.makeOrthographic(r, s, a, o, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(t2) {
      const e2 = super.toJSON(t2);
      return e2.object.zoom = this.zoom, e2.object.left = this.left, e2.object.right = this.right, e2.object.top = this.top, e2.object.bottom = this.bottom, e2.object.near = this.near, e2.object.far = this.far, null !== this.view && (e2.object.view = Object.assign({}, this.view)), e2;
    }
  };
  var Ta = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582];
  var wa = 20;
  var Ea = new ba();
  var Aa = new Kr();
  var Ra = null;
  var Ca = 0;
  var Ia = 0;
  var Pa = false;
  var La = (1 + Math.sqrt(5)) / 2;
  var Ua = 1 / La;
  var Da = [new Ci(-La, Ua, 0), new Ci(La, Ua, 0), new Ci(-Ua, 0, La), new Ci(Ua, 0, La), new Ci(0, La, -Ua), new Ci(0, La, Ua), new Ci(-1, 1, -1), new Ci(1, 1, -1), new Ci(-1, 1, 1), new Ci(1, 1, 1)];
  var Na = class {
    constructor(t2) {
      this._renderer = t2, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
    }
    fromScene(t2, e2 = 0, n2 = 0.1, i = 100) {
      Ra = this._renderer.getRenderTarget(), Ca = this._renderer.getActiveCubeFace(), Ia = this._renderer.getActiveMipmapLevel(), Pa = this._renderer.xr.enabled, this._renderer.xr.enabled = false, this._setSize(256);
      const r = this._allocateTargets();
      return r.depthBuffer = true, this._sceneToCubeUV(t2, n2, i, r), e2 > 0 && this._blur(r, 0, 0, e2), this._applyPMREM(r), this._cleanup(r), r;
    }
    fromEquirectangular(t2, e2 = null) {
      return this._fromTexture(t2, e2);
    }
    fromCubemap(t2, e2 = null) {
      return this._fromTexture(t2, e2);
    }
    compileCubemapShader() {
      null === this._cubemapMaterial && (this._cubemapMaterial = za(), this._compileMaterial(this._cubemapMaterial));
    }
    compileEquirectangularShader() {
      null === this._equirectMaterial && (this._equirectMaterial = Ba(), this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
      this._dispose(), null !== this._cubemapMaterial && this._cubemapMaterial.dispose(), null !== this._equirectMaterial && this._equirectMaterial.dispose();
    }
    _setSize(t2) {
      this._lodMax = Math.floor(Math.log2(t2)), this._cubeSize = Math.pow(2, this._lodMax);
    }
    _dispose() {
      null !== this._blurMaterial && this._blurMaterial.dispose(), null !== this._pingPongRenderTarget && this._pingPongRenderTarget.dispose();
      for (let t2 = 0; t2 < this._lodPlanes.length; t2++) this._lodPlanes[t2].dispose();
    }
    _cleanup(t2) {
      this._renderer.setRenderTarget(Ra, Ca, Ia), this._renderer.xr.enabled = Pa, t2.scissorTest = false, Fa(t2, 0, 0, t2.width, t2.height);
    }
    _fromTexture(t2, e2) {
      t2.mapping === lt || t2.mapping === ct ? this._setSize(0 === t2.image.length ? 16 : t2.image[0].width || t2.image[0].image.width) : this._setSize(t2.image.width / 4), Ra = this._renderer.getRenderTarget(), Ca = this._renderer.getActiveCubeFace(), Ia = this._renderer.getActiveMipmapLevel(), Pa = this._renderer.xr.enabled, this._renderer.xr.enabled = false;
      const n2 = e2 || this._allocateTargets();
      return this._textureToCubeUV(t2, n2), this._applyPMREM(n2), this._cleanup(n2), n2;
    }
    _allocateTargets() {
      const t2 = 3 * Math.max(this._cubeSize, 112), e2 = 4 * this._cubeSize, n2 = { magFilter: Mt, minFilter: Mt, generateMipmaps: false, type: Ut, format: kt, colorSpace: Ke, depthBuffer: false }, i = Oa(t2, e2, n2);
      if (null === this._pingPongRenderTarget || this._pingPongRenderTarget.width !== t2 || this._pingPongRenderTarget.height !== e2) {
        null !== this._pingPongRenderTarget && this._dispose(), this._pingPongRenderTarget = Oa(t2, e2, n2);
        const { _lodMax: i2 } = this;
        ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = (function(t3) {
          const e3 = [], n3 = [], i3 = [];
          let r = t3;
          const s = t3 - 4 + 1 + Ta.length;
          for (let a = 0; a < s; a++) {
            const s2 = Math.pow(2, r);
            n3.push(s2);
            let o = 1 / s2;
            a > t3 - 4 ? o = Ta[a - t3 + 4 - 1] : 0 === a && (o = 0), i3.push(o);
            const l = 1 / (s2 - 2), c = -l, h = 1 + l, u2 = [c, c, h, c, h, h, c, c, h, h, c, h], d2 = 6, p2 = 6, m = 3, f = 2, g2 = 1, v = new Float32Array(m * p2 * d2), _ = new Float32Array(f * p2 * d2), x = new Float32Array(g2 * p2 * d2);
            for (let t4 = 0; t4 < d2; t4++) {
              const e4 = t4 % 3 * 2 / 3 - 1, n4 = t4 > 2 ? 0 : -1, i4 = [e4, n4, 0, e4 + 2 / 3, n4, 0, e4 + 2 / 3, n4 + 1, 0, e4, n4, 0, e4 + 2 / 3, n4 + 1, 0, e4, n4 + 1, 0];
              v.set(i4, m * p2 * t4), _.set(u2, f * p2 * t4);
              const r2 = [t4, t4, t4, t4, t4, t4];
              x.set(r2, g2 * p2 * t4);
            }
            const y2 = new Es();
            y2.setAttribute("position", new cs(v, m)), y2.setAttribute("uv", new cs(_, f)), y2.setAttribute("faceIndex", new cs(x, g2)), e3.push(y2), r > 4 && r--;
          }
          return { lodPlanes: e3, sizeLods: n3, sigmas: i3 };
        })(i2)), this._blurMaterial = (function(t3, e3, n3) {
          const i3 = new Float32Array(wa), r = new Ci(0, 1, 0), s = new Xs({ name: "SphericalGaussianBlur", defines: { n: wa, CUBEUV_TEXEL_WIDTH: 1 / e3, CUBEUV_TEXEL_HEIGHT: 1 / n3, CUBEUV_MAX_MIP: `${t3}.0` }, uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: i3 }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: { value: 0 }, poleAxis: { value: r } }, vertexShader: ka(), fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			varying vec3 vOutputDirection;\n\n			uniform sampler2D envMap;\n			uniform int samples;\n			uniform float weights[ n ];\n			uniform bool latitudinal;\n			uniform float dTheta;\n			uniform float mipInt;\n			uniform vec3 poleAxis;\n\n			#define ENVMAP_TYPE_CUBE_UV\n			#include <cube_uv_reflection_fragment>\n\n			vec3 getSample( float theta, vec3 axis ) {\n\n				float cosTheta = cos( theta );\n				// Rodrigues' axis-angle rotation\n				vec3 sampleDirection = vOutputDirection * cosTheta\n					+ cross( axis, vOutputDirection ) * sin( theta )\n					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n				return bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n			}\n\n			void main() {\n\n				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n				}\n\n				axis = normalize( axis );\n\n				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n				for ( int i = 1; i < n; i++ ) {\n\n					if ( i >= samples ) {\n\n						break;\n\n					}\n\n					float theta = dTheta * float( i );\n					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n				}\n\n			}\n		", blending: 0, depthTest: false, depthWrite: false });
          return s;
        })(i2, t2, e2);
      }
      return i;
    }
    _compileMaterial(t2) {
      const e2 = new Bs(this._lodPlanes[0], t2);
      this._renderer.compile(e2, Ea);
    }
    _sceneToCubeUV(t2, e2, n2, i) {
      const r = new Js(90, 1, e2, n2), s = [1, -1, 1, 1, 1, 1], a = [1, 1, 1, -1, -1, -1], o = this._renderer, l = o.autoClear, c = o.toneMapping;
      o.getClearColor(Aa), o.toneMapping = 0, o.autoClear = false;
      const h = new es({ name: "PMREM.Background", side: 1, depthWrite: false, depthTest: false }), u2 = new Bs(new ks(), h);
      let d2 = false;
      const p2 = t2.background;
      p2 ? p2.isColor && (h.color.copy(p2), t2.background = null, d2 = true) : (h.color.copy(Aa), d2 = true);
      for (let e3 = 0; e3 < 6; e3++) {
        const n3 = e3 % 3;
        0 === n3 ? (r.up.set(0, s[e3], 0), r.lookAt(a[e3], 0, 0)) : 1 === n3 ? (r.up.set(0, 0, s[e3]), r.lookAt(0, a[e3], 0)) : (r.up.set(0, s[e3], 0), r.lookAt(0, 0, a[e3]));
        const l2 = this._cubeSize;
        Fa(i, n3 * l2, e3 > 2 ? l2 : 0, l2, l2), o.setRenderTarget(i), d2 && o.render(u2, r), o.render(t2, r);
      }
      u2.geometry.dispose(), u2.material.dispose(), o.toneMapping = c, o.autoClear = l, t2.background = p2;
    }
    _textureToCubeUV(t2, e2) {
      const n2 = this._renderer, i = t2.mapping === lt || t2.mapping === ct;
      i ? (null === this._cubemapMaterial && (this._cubemapMaterial = za()), this._cubemapMaterial.uniforms.flipEnvMap.value = false === t2.isRenderTargetTexture ? -1 : 1) : null === this._equirectMaterial && (this._equirectMaterial = Ba());
      const r = i ? this._cubemapMaterial : this._equirectMaterial, s = new Bs(this._lodPlanes[0], r);
      r.uniforms.envMap.value = t2;
      const a = this._cubeSize;
      Fa(e2, 0, 0, 3 * a, 2 * a), n2.setRenderTarget(e2), n2.render(s, Ea);
    }
    _applyPMREM(t2) {
      const e2 = this._renderer, n2 = e2.autoClear;
      e2.autoClear = false;
      const i = this._lodPlanes.length;
      for (let e3 = 1; e3 < i; e3++) {
        const n3 = Math.sqrt(this._sigmas[e3] * this._sigmas[e3] - this._sigmas[e3 - 1] * this._sigmas[e3 - 1]), r = Da[(i - e3 - 1) % Da.length];
        this._blur(t2, e3 - 1, e3, n3, r);
      }
      e2.autoClear = n2;
    }
    _blur(t2, e2, n2, i, r) {
      const s = this._pingPongRenderTarget;
      this._halfBlur(t2, s, e2, n2, i, "latitudinal", r), this._halfBlur(s, t2, n2, n2, i, "longitudinal", r);
    }
    _halfBlur(t2, e2, n2, i, r, s, a) {
      const o = this._renderer, l = this._blurMaterial;
      "latitudinal" !== s && "longitudinal" !== s && console.error("blur direction must be either latitudinal or longitudinal!");
      const c = new Bs(this._lodPlanes[i], l), h = l.uniforms, u2 = this._sizeLods[n2] - 1, d2 = isFinite(r) ? Math.PI / (2 * u2) : 2 * Math.PI / 39, p2 = r / d2, m = isFinite(r) ? 1 + Math.floor(3 * p2) : wa;
      m > wa && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);
      const f = [];
      let g2 = 0;
      for (let t3 = 0; t3 < wa; ++t3) {
        const e3 = t3 / p2, n3 = Math.exp(-e3 * e3 / 2);
        f.push(n3), 0 === t3 ? g2 += n3 : t3 < m && (g2 += 2 * n3);
      }
      for (let t3 = 0; t3 < f.length; t3++) f[t3] = f[t3] / g2;
      h.envMap.value = t2.texture, h.samples.value = m, h.weights.value = f, h.latitudinal.value = "latitudinal" === s, a && (h.poleAxis.value = a);
      const { _lodMax: v } = this;
      h.dTheta.value = d2, h.mipInt.value = v - n2;
      const _ = this._sizeLods[i];
      Fa(e2, 3 * _ * (i > v - 4 ? i - v + 4 : 0), 4 * (this._cubeSize - _), 3 * _, 2 * _), o.setRenderTarget(e2), o.render(c, Ea);
    }
  };
  function Oa(t2, e2, n2) {
    const i = new bi(t2, e2, n2);
    return i.texture.mapping = dt, i.texture.name = "PMREM.cubeUv", i.scissorTest = true, i;
  }
  function Fa(t2, e2, n2, i, r) {
    t2.viewport.set(e2, n2, i, r), t2.scissor.set(e2, n2, i, r);
  }
  function Ba() {
    return new Xs({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: ka(), fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			varying vec3 vOutputDirection;\n\n			uniform sampler2D envMap;\n\n			#include <common>\n\n			void main() {\n\n				vec3 outputDirection = normalize( vOutputDirection );\n				vec2 uv = equirectUv( outputDirection );\n\n				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );\n\n			}\n		", blending: 0, depthTest: false, depthWrite: false });
  }
  function za() {
    return new Xs({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: ka(), fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			uniform float flipEnvMap;\n\n			varying vec3 vOutputDirection;\n\n			uniform samplerCube envMap;\n\n			void main() {\n\n				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );\n\n			}\n		", blending: 0, depthTest: false, depthWrite: false });
  }
  function ka() {
    return "\n\n		precision mediump float;\n		precision mediump int;\n\n		attribute float faceIndex;\n\n		varying vec3 vOutputDirection;\n\n		// RH coordinate system; PMREM face-indexing convention\n		vec3 getDirection( vec2 uv, float face ) {\n\n			uv = 2.0 * uv - 1.0;\n\n			vec3 direction = vec3( uv, 1.0 );\n\n			if ( face == 0.0 ) {\n\n				direction = direction.zyx; // ( 1, v, u ) pos x\n\n			} else if ( face == 1.0 ) {\n\n				direction = direction.xzy;\n				direction.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n			} else if ( face == 2.0 ) {\n\n				direction.x *= -1.0; // ( -u, v, 1 ) pos z\n\n			} else if ( face == 3.0 ) {\n\n				direction = direction.zyx;\n				direction.xz *= -1.0; // ( -1, v, -u ) neg x\n\n			} else if ( face == 4.0 ) {\n\n				direction = direction.xzy;\n				direction.xy *= -1.0; // ( -u, -1, v ) neg y\n\n			} else if ( face == 5.0 ) {\n\n				direction.z *= -1.0; // ( u, v, -1 ) neg z\n\n			}\n\n			return direction;\n\n		}\n\n		void main() {\n\n			vOutputDirection = getDirection( uv, faceIndex );\n			gl_Position = vec4( position, 1.0 );\n\n		}\n	";
  }
  function Va(t2) {
    let e2 = /* @__PURE__ */ new WeakMap(), n2 = null;
    function i(t3) {
      const n3 = t3.target;
      n3.removeEventListener("dispose", i);
      const r = e2.get(n3);
      void 0 !== r && (e2.delete(n3), r.dispose());
    }
    return { get: function(r) {
      if (r && r.isTexture) {
        const s = r.mapping, a = s === ht || s === ut, o = s === lt || s === ct;
        if (a || o) {
          let s2 = e2.get(r);
          const l = void 0 !== s2 ? s2.texture.pmremVersion : 0;
          if (r.isRenderTargetTexture && r.pmremVersion !== l) return null === n2 && (n2 = new Na(t2)), s2 = a ? n2.fromEquirectangular(r, s2) : n2.fromCubemap(r, s2), s2.texture.pmremVersion = r.pmremVersion, e2.set(r, s2), s2.texture;
          if (void 0 !== s2) return s2.texture;
          {
            const l2 = r.image;
            return a && l2 && l2.height > 0 || o && l2 && (function(t3) {
              let e3 = 0;
              const n3 = 6;
              for (let i2 = 0; i2 < n3; i2++) void 0 !== t3[i2] && e3++;
              return e3 === n3;
            })(l2) ? (null === n2 && (n2 = new Na(t2)), s2 = a ? n2.fromEquirectangular(r) : n2.fromCubemap(r), s2.texture.pmremVersion = r.pmremVersion, e2.set(r, s2), r.addEventListener("dispose", i), s2.texture) : null;
          }
        }
      }
      return r;
    }, dispose: function() {
      e2 = /* @__PURE__ */ new WeakMap(), null !== n2 && (n2.dispose(), n2 = null);
    } };
  }
  function Ha(t2) {
    const e2 = {};
    function n2(n3) {
      if (void 0 !== e2[n3]) return e2[n3];
      let i;
      switch (n3) {
        case "WEBGL_depth_texture":
          i = t2.getExtension("WEBGL_depth_texture") || t2.getExtension("MOZ_WEBGL_depth_texture") || t2.getExtension("WEBKIT_WEBGL_depth_texture");
          break;
        case "EXT_texture_filter_anisotropic":
          i = t2.getExtension("EXT_texture_filter_anisotropic") || t2.getExtension("MOZ_EXT_texture_filter_anisotropic") || t2.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
          break;
        case "WEBGL_compressed_texture_s3tc":
          i = t2.getExtension("WEBGL_compressed_texture_s3tc") || t2.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || t2.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
          break;
        case "WEBGL_compressed_texture_pvrtc":
          i = t2.getExtension("WEBGL_compressed_texture_pvrtc") || t2.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
          break;
        default:
          i = t2.getExtension(n3);
      }
      return e2[n3] = i, i;
    }
    return { has: function(t3) {
      return null !== n2(t3);
    }, init: function() {
      n2("EXT_color_buffer_float"), n2("WEBGL_clip_cull_distance"), n2("OES_texture_float_linear"), n2("EXT_color_buffer_half_float"), n2("WEBGL_multisampled_render_to_texture"), n2("WEBGL_render_shared_exponent");
    }, get: function(t3) {
      const e3 = n2(t3);
      return null === e3 && si("THREE.WebGLRenderer: " + t3 + " extension not supported."), e3;
    } };
  }
  function Ga(t2, e2, n2, i) {
    const r = {}, s = /* @__PURE__ */ new WeakMap();
    function a(t3) {
      const o2 = t3.target;
      null !== o2.index && e2.remove(o2.index);
      for (const t4 in o2.attributes) e2.remove(o2.attributes[t4]);
      for (const t4 in o2.morphAttributes) {
        const n3 = o2.morphAttributes[t4];
        for (let t5 = 0, i2 = n3.length; t5 < i2; t5++) e2.remove(n3[t5]);
      }
      o2.removeEventListener("dispose", a), delete r[o2.id];
      const l = s.get(o2);
      l && (e2.remove(l), s.delete(o2)), i.releaseStatesOfGeometry(o2), true === o2.isInstancedBufferGeometry && delete o2._maxInstanceCount, n2.memory.geometries--;
    }
    function o(t3) {
      const n3 = [], i2 = t3.index, r2 = t3.attributes.position;
      let a2 = 0;
      if (null !== i2) {
        const t4 = i2.array;
        a2 = i2.version;
        for (let e3 = 0, i3 = t4.length; e3 < i3; e3 += 3) {
          const i4 = t4[e3 + 0], r3 = t4[e3 + 1], s2 = t4[e3 + 2];
          n3.push(i4, r3, r3, s2, s2, i4);
        }
      } else {
        if (void 0 === r2) return;
        {
          const t4 = r2.array;
          a2 = r2.version;
          for (let e3 = 0, i3 = t4.length / 3 - 1; e3 < i3; e3 += 3) {
            const t5 = e3 + 0, i4 = e3 + 1, r3 = e3 + 2;
            n3.push(t5, i4, i4, r3, r3, t5);
          }
        }
      }
      const o2 = new (Qn(n3) ? gs : ms)(n3, 1);
      o2.version = a2;
      const l = s.get(t3);
      l && e2.remove(l), s.set(t3, o2);
    }
    return { get: function(t3, e3) {
      return true === r[e3.id] || (e3.addEventListener("dispose", a), r[e3.id] = true, n2.memory.geometries++), e3;
    }, update: function(n3) {
      const i2 = n3.attributes;
      for (const n4 in i2) e2.update(i2[n4], t2.ARRAY_BUFFER);
      const r2 = n3.morphAttributes;
      for (const n4 in r2) {
        const i3 = r2[n4];
        for (let n5 = 0, r3 = i3.length; n5 < r3; n5++) e2.update(i3[n5], t2.ARRAY_BUFFER);
      }
    }, getWireframeAttribute: function(t3) {
      const e3 = s.get(t3);
      if (e3) {
        const n3 = t3.index;
        null !== n3 && e3.version < n3.version && o(t3);
      } else o(t3);
      return s.get(t3);
    } };
  }
  function Wa(t2, e2, n2) {
    let i, r, s;
    function a(e3, a2, o) {
      0 !== o && (t2.drawElementsInstanced(i, a2, r, e3 * s, o), n2.update(a2, i, o));
    }
    this.setMode = function(t3) {
      i = t3;
    }, this.setIndex = function(t3) {
      r = t3.type, s = t3.bytesPerElement;
    }, this.render = function(e3, a2) {
      t2.drawElements(i, a2, r, e3 * s), n2.update(a2, i, 1);
    }, this.renderInstances = a, this.renderMultiDraw = function(t3, s2, a2) {
      if (0 === a2) return;
      e2.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i, s2, 0, r, t3, 0, a2);
      let o = 0;
      for (let t4 = 0; t4 < a2; t4++) o += s2[t4];
      n2.update(o, i, 1);
    }, this.renderMultiDrawInstances = function(t3, o, l, c) {
      if (0 === l) return;
      const h = e2.get("WEBGL_multi_draw");
      if (null === h) for (let e3 = 0; e3 < t3.length; e3++) a(t3[e3] / s, o[e3], c[e3]);
      else {
        h.multiDrawElementsInstancedWEBGL(i, o, 0, r, t3, 0, c, 0, l);
        let e3 = 0;
        for (let t4 = 0; t4 < l; t4++) e3 += o[t4] * c[t4];
        n2.update(e3, i, 1);
      }
    };
  }
  function Xa(t2) {
    const e2 = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
    return { memory: { geometries: 0, textures: 0 }, render: e2, programs: null, autoReset: true, reset: function() {
      e2.calls = 0, e2.triangles = 0, e2.points = 0, e2.lines = 0;
    }, update: function(n2, i, r) {
      switch (e2.calls++, i) {
        case t2.TRIANGLES:
          e2.triangles += r * (n2 / 3);
          break;
        case t2.LINES:
          e2.lines += r * (n2 / 2);
          break;
        case t2.LINE_STRIP:
          e2.lines += r * (n2 - 1);
          break;
        case t2.LINE_LOOP:
          e2.lines += r * n2;
          break;
        case t2.POINTS:
          e2.points += r * n2;
          break;
        default:
          console.error("THREE.WebGLInfo: Unknown draw mode:", i);
      }
    } };
  }
  function ja(t2, e2, n2) {
    const i = /* @__PURE__ */ new WeakMap(), r = new Mi();
    return { update: function(s, a, o) {
      const l = s.morphTargetInfluences, c = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, h = void 0 !== c ? c.length : 0;
      let u2 = i.get(a);
      if (void 0 === u2 || u2.count !== h) {
        let T = function() {
          S3.dispose(), i.delete(a), a.removeEventListener("dispose", T);
        };
        void 0 !== u2 && u2.texture.dispose();
        const d2 = void 0 !== a.morphAttributes.position, p2 = void 0 !== a.morphAttributes.normal, m = void 0 !== a.morphAttributes.color, f = a.morphAttributes.position || [], g2 = a.morphAttributes.normal || [], v = a.morphAttributes.color || [];
        let _ = 0;
        true === d2 && (_ = 1), true === p2 && (_ = 2), true === m && (_ = 3);
        let x = a.attributes.position.count * _, y2 = 1;
        x > e2.maxTextureSize && (y2 = Math.ceil(x / e2.maxTextureSize), x = e2.maxTextureSize);
        const M3 = new Float32Array(x * y2 * 4 * h), S3 = new Ti(M3, x, y2, h);
        S3.type = Lt, S3.needsUpdate = true;
        const b = 4 * _;
        for (let w2 = 0; w2 < h; w2++) {
          const E2 = f[w2], A2 = g2[w2], R2 = v[w2], C3 = x * y2 * 4 * w2;
          for (let I2 = 0; I2 < E2.count; I2++) {
            const P2 = I2 * b;
            true === d2 && (r.fromBufferAttribute(E2, I2), M3[C3 + P2 + 0] = r.x, M3[C3 + P2 + 1] = r.y, M3[C3 + P2 + 2] = r.z, M3[C3 + P2 + 3] = 0), true === p2 && (r.fromBufferAttribute(A2, I2), M3[C3 + P2 + 4] = r.x, M3[C3 + P2 + 5] = r.y, M3[C3 + P2 + 6] = r.z, M3[C3 + P2 + 7] = 0), true === m && (r.fromBufferAttribute(R2, I2), M3[C3 + P2 + 8] = r.x, M3[C3 + P2 + 9] = r.y, M3[C3 + P2 + 10] = r.z, M3[C3 + P2 + 11] = 4 === R2.itemSize ? r.w : 1);
          }
        }
        u2 = { count: h, texture: S3, size: new Jn(x, y2) }, i.set(a, u2), a.addEventListener("dispose", T);
      }
      if (true === s.isInstancedMesh && null !== s.morphTexture) o.getUniforms().setValue(t2, "morphTexture", s.morphTexture, n2);
      else {
        let L2 = 0;
        for (let D2 = 0; D2 < l.length; D2++) L2 += l[D2];
        const U2 = a.morphTargetsRelative ? 1 : 1 - L2;
        o.getUniforms().setValue(t2, "morphTargetBaseInfluence", U2), o.getUniforms().setValue(t2, "morphTargetInfluences", l);
      }
      o.getUniforms().setValue(t2, "morphTargetsTexture", u2.texture, n2), o.getUniforms().setValue(t2, "morphTargetsTextureSize", u2.size);
    } };
  }
  function qa(t2, e2, n2, i) {
    let r = /* @__PURE__ */ new WeakMap();
    function s(t3) {
      const e3 = t3.target;
      e3.removeEventListener("dispose", s), n2.remove(e3.instanceMatrix), null !== e3.instanceColor && n2.remove(e3.instanceColor);
    }
    return { update: function(a) {
      const o = i.render.frame, l = a.geometry, c = e2.get(a, l);
      if (r.get(c) !== o && (e2.update(c), r.set(c, o)), a.isInstancedMesh && (false === a.hasEventListener("dispose", s) && a.addEventListener("dispose", s), r.get(a) !== o && (n2.update(a.instanceMatrix, t2.ARRAY_BUFFER), null !== a.instanceColor && n2.update(a.instanceColor, t2.ARRAY_BUFFER), r.set(a, o))), a.isSkinnedMesh) {
        const t3 = a.skeleton;
        r.get(t3) !== o && (t3.update(), r.set(t3, o));
      }
      return c;
    }, dispose: function() {
      r = /* @__PURE__ */ new WeakMap();
    } };
  }
  var Ya = class extends yi {
    constructor(t2, e2, n2, i, r, s, a, o, l, c = 1026) {
      if (c !== Gt && c !== Wt) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
      void 0 === n2 && c === Gt && (n2 = Pt), void 0 === n2 && c === Wt && (n2 = Ot), super(null, i, r, s, a, o, c, n2, l), this.isDepthTexture = true, this.image = { width: t2, height: e2 }, this.magFilter = void 0 !== a ? a : gt, this.minFilter = void 0 !== o ? o : gt, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
    }
    copy(t2) {
      return super.copy(t2), this.compareFunction = t2.compareFunction, this;
    }
    toJSON(t2) {
      const e2 = super.toJSON(t2);
      return null !== this.compareFunction && (e2.compareFunction = this.compareFunction), e2;
    }
  };
  var Za = new yi();
  var Ja = new Ya(1, 1);
  var Ka = new Ti();
  var $a = new Ei();
  var Qa = new Qs();
  var to = [];
  var eo = [];
  var no = new Float32Array(16);
  var io = new Float32Array(9);
  var ro = new Float32Array(4);
  function so(t2, e2, n2) {
    const i = t2[0];
    if (i <= 0 || i > 0) return t2;
    const r = e2 * n2;
    let s = to[r];
    if (void 0 === s && (s = new Float32Array(r), to[r] = s), 0 !== e2) {
      i.toArray(s, 0);
      for (let i2 = 1, r2 = 0; i2 !== e2; ++i2) r2 += n2, t2[i2].toArray(s, r2);
    }
    return s;
  }
  function ao(t2, e2) {
    if (t2.length !== e2.length) return false;
    for (let n2 = 0, i = t2.length; n2 < i; n2++) if (t2[n2] !== e2[n2]) return false;
    return true;
  }
  function oo(t2, e2) {
    for (let n2 = 0, i = e2.length; n2 < i; n2++) t2[n2] = e2[n2];
  }
  function lo(t2, e2) {
    let n2 = eo[e2];
    void 0 === n2 && (n2 = new Int32Array(e2), eo[e2] = n2);
    for (let i = 0; i !== e2; ++i) n2[i] = t2.allocateTextureUnit();
    return n2;
  }
  function co(t2, e2) {
    const n2 = this.cache;
    n2[0] !== e2 && (t2.uniform1f(this.addr, e2), n2[0] = e2);
  }
  function ho(t2, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y || (t2.uniform2f(this.addr, e2.x, e2.y), n2[0] = e2.x, n2[1] = e2.y);
    else {
      if (ao(n2, e2)) return;
      t2.uniform2fv(this.addr, e2), oo(n2, e2);
    }
  }
  function uo(t2, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y && n2[2] === e2.z || (t2.uniform3f(this.addr, e2.x, e2.y, e2.z), n2[0] = e2.x, n2[1] = e2.y, n2[2] = e2.z);
    else if (void 0 !== e2.r) n2[0] === e2.r && n2[1] === e2.g && n2[2] === e2.b || (t2.uniform3f(this.addr, e2.r, e2.g, e2.b), n2[0] = e2.r, n2[1] = e2.g, n2[2] = e2.b);
    else {
      if (ao(n2, e2)) return;
      t2.uniform3fv(this.addr, e2), oo(n2, e2);
    }
  }
  function po(t2, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y && n2[2] === e2.z && n2[3] === e2.w || (t2.uniform4f(this.addr, e2.x, e2.y, e2.z, e2.w), n2[0] = e2.x, n2[1] = e2.y, n2[2] = e2.z, n2[3] = e2.w);
    else {
      if (ao(n2, e2)) return;
      t2.uniform4fv(this.addr, e2), oo(n2, e2);
    }
  }
  function mo(t2, e2) {
    const n2 = this.cache, i = e2.elements;
    if (void 0 === i) {
      if (ao(n2, e2)) return;
      t2.uniformMatrix2fv(this.addr, false, e2), oo(n2, e2);
    } else {
      if (ao(n2, i)) return;
      ro.set(i), t2.uniformMatrix2fv(this.addr, false, ro), oo(n2, i);
    }
  }
  function fo(t2, e2) {
    const n2 = this.cache, i = e2.elements;
    if (void 0 === i) {
      if (ao(n2, e2)) return;
      t2.uniformMatrix3fv(this.addr, false, e2), oo(n2, e2);
    } else {
      if (ao(n2, i)) return;
      io.set(i), t2.uniformMatrix3fv(this.addr, false, io), oo(n2, i);
    }
  }
  function go(t2, e2) {
    const n2 = this.cache, i = e2.elements;
    if (void 0 === i) {
      if (ao(n2, e2)) return;
      t2.uniformMatrix4fv(this.addr, false, e2), oo(n2, e2);
    } else {
      if (ao(n2, i)) return;
      no.set(i), t2.uniformMatrix4fv(this.addr, false, no), oo(n2, i);
    }
  }
  function vo(t2, e2) {
    const n2 = this.cache;
    n2[0] !== e2 && (t2.uniform1i(this.addr, e2), n2[0] = e2);
  }
  function _o(t2, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y || (t2.uniform2i(this.addr, e2.x, e2.y), n2[0] = e2.x, n2[1] = e2.y);
    else {
      if (ao(n2, e2)) return;
      t2.uniform2iv(this.addr, e2), oo(n2, e2);
    }
  }
  function xo(t2, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y && n2[2] === e2.z || (t2.uniform3i(this.addr, e2.x, e2.y, e2.z), n2[0] = e2.x, n2[1] = e2.y, n2[2] = e2.z);
    else {
      if (ao(n2, e2)) return;
      t2.uniform3iv(this.addr, e2), oo(n2, e2);
    }
  }
  function yo(t2, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y && n2[2] === e2.z && n2[3] === e2.w || (t2.uniform4i(this.addr, e2.x, e2.y, e2.z, e2.w), n2[0] = e2.x, n2[1] = e2.y, n2[2] = e2.z, n2[3] = e2.w);
    else {
      if (ao(n2, e2)) return;
      t2.uniform4iv(this.addr, e2), oo(n2, e2);
    }
  }
  function Mo(t2, e2) {
    const n2 = this.cache;
    n2[0] !== e2 && (t2.uniform1ui(this.addr, e2), n2[0] = e2);
  }
  function So(t2, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y || (t2.uniform2ui(this.addr, e2.x, e2.y), n2[0] = e2.x, n2[1] = e2.y);
    else {
      if (ao(n2, e2)) return;
      t2.uniform2uiv(this.addr, e2), oo(n2, e2);
    }
  }
  function bo(t2, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y && n2[2] === e2.z || (t2.uniform3ui(this.addr, e2.x, e2.y, e2.z), n2[0] = e2.x, n2[1] = e2.y, n2[2] = e2.z);
    else {
      if (ao(n2, e2)) return;
      t2.uniform3uiv(this.addr, e2), oo(n2, e2);
    }
  }
  function To(t2, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y && n2[2] === e2.z && n2[3] === e2.w || (t2.uniform4ui(this.addr, e2.x, e2.y, e2.z, e2.w), n2[0] = e2.x, n2[1] = e2.y, n2[2] = e2.z, n2[3] = e2.w);
    else {
      if (ao(n2, e2)) return;
      t2.uniform4uiv(this.addr, e2), oo(n2, e2);
    }
  }
  function wo(t2, e2, n2) {
    const i = this.cache, r = n2.allocateTextureUnit();
    let s;
    i[0] !== r && (t2.uniform1i(this.addr, r), i[0] = r), this.type === t2.SAMPLER_2D_SHADOW ? (Ja.compareFunction = 515, s = Ja) : s = Za, n2.setTexture2D(e2 || s, r);
  }
  function Eo(t2, e2, n2) {
    const i = this.cache, r = n2.allocateTextureUnit();
    i[0] !== r && (t2.uniform1i(this.addr, r), i[0] = r), n2.setTexture3D(e2 || $a, r);
  }
  function Ao(t2, e2, n2) {
    const i = this.cache, r = n2.allocateTextureUnit();
    i[0] !== r && (t2.uniform1i(this.addr, r), i[0] = r), n2.setTextureCube(e2 || Qa, r);
  }
  function Ro(t2, e2, n2) {
    const i = this.cache, r = n2.allocateTextureUnit();
    i[0] !== r && (t2.uniform1i(this.addr, r), i[0] = r), n2.setTexture2DArray(e2 || Ka, r);
  }
  function Co(t2, e2) {
    t2.uniform1fv(this.addr, e2);
  }
  function Io(t2, e2) {
    const n2 = so(e2, this.size, 2);
    t2.uniform2fv(this.addr, n2);
  }
  function Po(t2, e2) {
    const n2 = so(e2, this.size, 3);
    t2.uniform3fv(this.addr, n2);
  }
  function Lo(t2, e2) {
    const n2 = so(e2, this.size, 4);
    t2.uniform4fv(this.addr, n2);
  }
  function Uo(t2, e2) {
    const n2 = so(e2, this.size, 4);
    t2.uniformMatrix2fv(this.addr, false, n2);
  }
  function Do(t2, e2) {
    const n2 = so(e2, this.size, 9);
    t2.uniformMatrix3fv(this.addr, false, n2);
  }
  function No(t2, e2) {
    const n2 = so(e2, this.size, 16);
    t2.uniformMatrix4fv(this.addr, false, n2);
  }
  function Oo(t2, e2) {
    t2.uniform1iv(this.addr, e2);
  }
  function Fo(t2, e2) {
    t2.uniform2iv(this.addr, e2);
  }
  function Bo(t2, e2) {
    t2.uniform3iv(this.addr, e2);
  }
  function zo(t2, e2) {
    t2.uniform4iv(this.addr, e2);
  }
  function ko(t2, e2) {
    t2.uniform1uiv(this.addr, e2);
  }
  function Vo(t2, e2) {
    t2.uniform2uiv(this.addr, e2);
  }
  function Ho(t2, e2) {
    t2.uniform3uiv(this.addr, e2);
  }
  function Go(t2, e2) {
    t2.uniform4uiv(this.addr, e2);
  }
  function Wo(t2, e2, n2) {
    const i = this.cache, r = e2.length, s = lo(n2, r);
    ao(i, s) || (t2.uniform1iv(this.addr, s), oo(i, s));
    for (let t3 = 0; t3 !== r; ++t3) n2.setTexture2D(e2[t3] || Za, s[t3]);
  }
  function Xo(t2, e2, n2) {
    const i = this.cache, r = e2.length, s = lo(n2, r);
    ao(i, s) || (t2.uniform1iv(this.addr, s), oo(i, s));
    for (let t3 = 0; t3 !== r; ++t3) n2.setTexture3D(e2[t3] || $a, s[t3]);
  }
  function jo(t2, e2, n2) {
    const i = this.cache, r = e2.length, s = lo(n2, r);
    ao(i, s) || (t2.uniform1iv(this.addr, s), oo(i, s));
    for (let t3 = 0; t3 !== r; ++t3) n2.setTextureCube(e2[t3] || Qa, s[t3]);
  }
  function qo(t2, e2, n2) {
    const i = this.cache, r = e2.length, s = lo(n2, r);
    ao(i, s) || (t2.uniform1iv(this.addr, s), oo(i, s));
    for (let t3 = 0; t3 !== r; ++t3) n2.setTexture2DArray(e2[t3] || Ka, s[t3]);
  }
  var Yo = class {
    constructor(t2, e2, n2) {
      this.id = t2, this.addr = n2, this.cache = [], this.type = e2.type, this.setValue = (function(t3) {
        switch (t3) {
          case 5126:
            return co;
          case 35664:
            return ho;
          case 35665:
            return uo;
          case 35666:
            return po;
          case 35674:
            return mo;
          case 35675:
            return fo;
          case 35676:
            return go;
          case 5124:
          case 35670:
            return vo;
          case 35667:
          case 35671:
            return _o;
          case 35668:
          case 35672:
            return xo;
          case 35669:
          case 35673:
            return yo;
          case 5125:
            return Mo;
          case 36294:
            return So;
          case 36295:
            return bo;
          case 36296:
            return To;
          case 35678:
          case 36198:
          case 36298:
          case 36306:
          case 35682:
            return wo;
          case 35679:
          case 36299:
          case 36307:
            return Eo;
          case 35680:
          case 36300:
          case 36308:
          case 36293:
            return Ao;
          case 36289:
          case 36303:
          case 36311:
          case 36292:
            return Ro;
        }
      })(e2.type);
    }
  };
  var Zo = class {
    constructor(t2, e2, n2) {
      this.id = t2, this.addr = n2, this.cache = [], this.type = e2.type, this.size = e2.size, this.setValue = (function(t3) {
        switch (t3) {
          case 5126:
            return Co;
          case 35664:
            return Io;
          case 35665:
            return Po;
          case 35666:
            return Lo;
          case 35674:
            return Uo;
          case 35675:
            return Do;
          case 35676:
            return No;
          case 5124:
          case 35670:
            return Oo;
          case 35667:
          case 35671:
            return Fo;
          case 35668:
          case 35672:
            return Bo;
          case 35669:
          case 35673:
            return zo;
          case 5125:
            return ko;
          case 36294:
            return Vo;
          case 36295:
            return Ho;
          case 36296:
            return Go;
          case 35678:
          case 36198:
          case 36298:
          case 36306:
          case 35682:
            return Wo;
          case 35679:
          case 36299:
          case 36307:
            return Xo;
          case 35680:
          case 36300:
          case 36308:
          case 36293:
            return jo;
          case 36289:
          case 36303:
          case 36311:
          case 36292:
            return qo;
        }
      })(e2.type);
    }
  };
  var Jo = class {
    constructor(t2) {
      this.id = t2, this.seq = [], this.map = {};
    }
    setValue(t2, e2, n2) {
      const i = this.seq;
      for (let r = 0, s = i.length; r !== s; ++r) {
        const s2 = i[r];
        s2.setValue(t2, e2[s2.id], n2);
      }
    }
  };
  var Ko = /(\w+)(\])?(\[|\.)?/g;
  function $o(t2, e2) {
    t2.seq.push(e2), t2.map[e2.id] = e2;
  }
  function Qo(t2, e2, n2) {
    const i = t2.name, r = i.length;
    for (Ko.lastIndex = 0; ; ) {
      const s = Ko.exec(i), a = Ko.lastIndex;
      let o = s[1];
      const l = "]" === s[2], c = s[3];
      if (l && (o |= 0), void 0 === c || "[" === c && a + 2 === r) {
        $o(n2, void 0 === c ? new Yo(o, t2, e2) : new Zo(o, t2, e2));
        break;
      }
      {
        let t3 = n2.map[o];
        void 0 === t3 && (t3 = new Jo(o), $o(n2, t3)), n2 = t3;
      }
    }
  }
  var tl = class {
    constructor(t2, e2) {
      this.seq = [], this.map = {};
      const n2 = t2.getProgramParameter(e2, t2.ACTIVE_UNIFORMS);
      for (let i = 0; i < n2; ++i) {
        const n3 = t2.getActiveUniform(e2, i);
        Qo(n3, t2.getUniformLocation(e2, n3.name), this);
      }
    }
    setValue(t2, e2, n2, i) {
      const r = this.map[e2];
      void 0 !== r && r.setValue(t2, n2, i);
    }
    setOptional(t2, e2, n2) {
      const i = e2[n2];
      void 0 !== i && this.setValue(t2, n2, i);
    }
    static upload(t2, e2, n2, i) {
      for (let r = 0, s = e2.length; r !== s; ++r) {
        const s2 = e2[r], a = n2[s2.id];
        false !== a.needsUpdate && s2.setValue(t2, a.value, i);
      }
    }
    static seqWithValue(t2, e2) {
      const n2 = [];
      for (let i = 0, r = t2.length; i !== r; ++i) {
        const r2 = t2[i];
        r2.id in e2 && n2.push(r2);
      }
      return n2;
    }
  };
  function el(t2, e2, n2) {
    const i = t2.createShader(e2);
    return t2.shaderSource(i, n2), t2.compileShader(i), i;
  }
  var nl = 0;
  var il = new Kn();
  function rl(t2, e2, n2) {
    const i = t2.getShaderParameter(e2, t2.COMPILE_STATUS), r = t2.getShaderInfoLog(e2).trim();
    if (i && "" === r) return "";
    const s = /ERROR: 0:(\d+)/.exec(r);
    if (s) {
      const i2 = parseInt(s[1]);
      return n2.toUpperCase() + "\n\n" + r + "\n\n" + (function(t3, e3) {
        const n3 = t3.split("\n"), i3 = [], r2 = Math.max(e3 - 6, 0), s2 = Math.min(e3 + 6, n3.length);
        for (let t4 = r2; t4 < s2; t4++) {
          const r3 = t4 + 1;
          i3.push(`${r3 === e3 ? ">" : " "} ${r3}: ${n3[t4]}`);
        }
        return i3.join("\n");
      })(t2.getShaderSource(e2), i2);
    }
    return r;
  }
  function sl(t2, e2) {
    const n2 = (function(t3) {
      ai._getMatrix(il, ai.workingColorSpace, t3);
      const e3 = `mat3( ${il.elements.map(((t4) => t4.toFixed(4)))} )`;
      switch (ai.getTransfer(t3)) {
        case $e:
          return [e3, "LinearTransferOETF"];
        case Qe:
          return [e3, "sRGBTransferOETF"];
        default:
          return console.warn("THREE.WebGLProgram: Unsupported color space: ", t3), [e3, "LinearTransferOETF"];
      }
    })(e2);
    return [`vec4 ${t2}( vec4 value ) {`, `	return ${n2[1]}( vec4( value.rgb * ${n2[0]}, value.a ) );`, "}"].join("\n");
  }
  function al(t2, e2) {
    let n2;
    switch (e2) {
      case 1:
        n2 = "Linear";
        break;
      case 2:
        n2 = "Reinhard";
        break;
      case 3:
        n2 = "Cineon";
        break;
      case 4:
        n2 = "ACESFilmic";
        break;
      case 6:
        n2 = "AgX";
        break;
      case 7:
        n2 = "Neutral";
        break;
      case 5:
        n2 = "Custom";
        break;
      default:
        console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e2), n2 = "Linear";
    }
    return "vec3 " + t2 + "( vec3 color ) { return " + n2 + "ToneMapping( color ); }";
  }
  var ol = new Ci();
  function ll() {
    ai.getLuminanceCoefficients(ol);
    return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${ol.x.toFixed(4)}, ${ol.y.toFixed(4)}, ${ol.z.toFixed(4)} );`, "	return dot( weights, rgb );", "}"].join("\n");
  }
  function cl(t2) {
    return "" !== t2;
  }
  function hl(t2, e2) {
    const n2 = e2.numSpotLightShadows + e2.numSpotLightMaps - e2.numSpotLightShadowsWithMaps;
    return t2.replace(/NUM_DIR_LIGHTS/g, e2.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e2.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e2.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, n2).replace(/NUM_RECT_AREA_LIGHTS/g, e2.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e2.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e2.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e2.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e2.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e2.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e2.numPointLightShadows);
  }
  function ul(t2, e2) {
    return t2.replace(/NUM_CLIPPING_PLANES/g, e2.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e2.numClippingPlanes - e2.numClipIntersection);
  }
  var dl = /^[ \t]*#include +<([\w\d./]+)>/gm;
  function pl(t2) {
    return t2.replace(dl, fl);
  }
  var ml = /* @__PURE__ */ new Map();
  function fl(t2, e2) {
    let n2 = ua[e2];
    if (void 0 === n2) {
      const t3 = ml.get(e2);
      if (void 0 === t3) throw new Error("Can not resolve #include <" + e2 + ">");
      n2 = ua[t3], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e2, t3);
    }
    return pl(n2);
  }
  var gl = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
  function vl(t2) {
    return t2.replace(gl, _l);
  }
  function _l(t2, e2, n2, i) {
    let r = "";
    for (let t3 = parseInt(e2); t3 < parseInt(n2); t3++) r += i.replace(/\[\s*i\s*\]/g, "[ " + t3 + " ]").replace(/UNROLLED_LOOP_INDEX/g, t3);
    return r;
  }
  function xl(t2) {
    let e2 = `precision ${t2.precision} float;
	precision ${t2.precision} int;
	precision ${t2.precision} sampler2D;
	precision ${t2.precision} samplerCube;
	precision ${t2.precision} sampler3D;
	precision ${t2.precision} sampler2DArray;
	precision ${t2.precision} sampler2DShadow;
	precision ${t2.precision} samplerCubeShadow;
	precision ${t2.precision} sampler2DArrayShadow;
	precision ${t2.precision} isampler2D;
	precision ${t2.precision} isampler3D;
	precision ${t2.precision} isamplerCube;
	precision ${t2.precision} isampler2DArray;
	precision ${t2.precision} usampler2D;
	precision ${t2.precision} usampler3D;
	precision ${t2.precision} usamplerCube;
	precision ${t2.precision} usampler2DArray;
	`;
    return "highp" === t2.precision ? e2 += "\n#define HIGH_PRECISION" : "mediump" === t2.precision ? e2 += "\n#define MEDIUM_PRECISION" : "lowp" === t2.precision && (e2 += "\n#define LOW_PRECISION"), e2;
  }
  function yl(t2, e2, n2, i) {
    const r = t2.getContext(), s = n2.defines;
    let a = n2.vertexShader, o = n2.fragmentShader;
    const l = (function(t3) {
      let e3 = "SHADOWMAP_TYPE_BASIC";
      return 1 === t3.shadowMapType ? e3 = "SHADOWMAP_TYPE_PCF" : 2 === t3.shadowMapType ? e3 = "SHADOWMAP_TYPE_PCF_SOFT" : 3 === t3.shadowMapType && (e3 = "SHADOWMAP_TYPE_VSM"), e3;
    })(n2), c = (function(t3) {
      let e3 = "ENVMAP_TYPE_CUBE";
      if (t3.envMap) switch (t3.envMapMode) {
        case lt:
        case ct:
          e3 = "ENVMAP_TYPE_CUBE";
          break;
        case dt:
          e3 = "ENVMAP_TYPE_CUBE_UV";
      }
      return e3;
    })(n2), h = (function(t3) {
      let e3 = "ENVMAP_MODE_REFLECTION";
      t3.envMap && t3.envMapMode === ct && (e3 = "ENVMAP_MODE_REFRACTION");
      return e3;
    })(n2), u2 = (function(t3) {
      let e3 = "ENVMAP_BLENDING_NONE";
      if (t3.envMap) switch (t3.combine) {
        case 0:
          e3 = "ENVMAP_BLENDING_MULTIPLY";
          break;
        case 1:
          e3 = "ENVMAP_BLENDING_MIX";
          break;
        case 2:
          e3 = "ENVMAP_BLENDING_ADD";
      }
      return e3;
    })(n2), d2 = (function(t3) {
      const e3 = t3.envMapCubeUVHeight;
      if (null === e3) return null;
      const n3 = Math.log2(e3) - 2, i2 = 1 / e3;
      return { texelWidth: 1 / (3 * Math.max(Math.pow(2, n3), 112)), texelHeight: i2, maxMip: n3 };
    })(n2), p2 = (function(t3) {
      return [t3.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", t3.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(cl).join("\n");
    })(n2), m = (function(t3) {
      const e3 = [];
      for (const n3 in t3) {
        const i2 = t3[n3];
        false !== i2 && e3.push("#define " + n3 + " " + i2);
      }
      return e3.join("\n");
    })(s), f = r.createProgram();
    let g2, v, _ = n2.glslVersion ? "#version " + n2.glslVersion + "\n" : "";
    n2.isRawShaderMaterial ? (g2 = ["#define SHADER_TYPE " + n2.shaderType, "#define SHADER_NAME " + n2.shaderName, m].filter(cl).join("\n"), g2.length > 0 && (g2 += "\n"), v = ["#define SHADER_TYPE " + n2.shaderType, "#define SHADER_NAME " + n2.shaderName, m].filter(cl).join("\n"), v.length > 0 && (v += "\n")) : (g2 = [xl(n2), "#define SHADER_TYPE " + n2.shaderType, "#define SHADER_NAME " + n2.shaderName, m, n2.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", n2.batching ? "#define USE_BATCHING" : "", n2.batchingColor ? "#define USE_BATCHING_COLOR" : "", n2.instancing ? "#define USE_INSTANCING" : "", n2.instancingColor ? "#define USE_INSTANCING_COLOR" : "", n2.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", n2.useFog && n2.fog ? "#define USE_FOG" : "", n2.useFog && n2.fogExp2 ? "#define FOG_EXP2" : "", n2.map ? "#define USE_MAP" : "", n2.envMap ? "#define USE_ENVMAP" : "", n2.envMap ? "#define " + h : "", n2.lightMap ? "#define USE_LIGHTMAP" : "", n2.aoMap ? "#define USE_AOMAP" : "", n2.bumpMap ? "#define USE_BUMPMAP" : "", n2.normalMap ? "#define USE_NORMALMAP" : "", n2.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", n2.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", n2.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", n2.emissiveMap ? "#define USE_EMISSIVEMAP" : "", n2.anisotropy ? "#define USE_ANISOTROPY" : "", n2.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", n2.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", n2.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", n2.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", n2.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", n2.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", n2.specularMap ? "#define USE_SPECULARMAP" : "", n2.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", n2.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", n2.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", n2.metalnessMap ? "#define USE_METALNESSMAP" : "", n2.alphaMap ? "#define USE_ALPHAMAP" : "", n2.alphaHash ? "#define USE_ALPHAHASH" : "", n2.transmission ? "#define USE_TRANSMISSION" : "", n2.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", n2.thicknessMap ? "#define USE_THICKNESSMAP" : "", n2.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", n2.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", n2.mapUv ? "#define MAP_UV " + n2.mapUv : "", n2.alphaMapUv ? "#define ALPHAMAP_UV " + n2.alphaMapUv : "", n2.lightMapUv ? "#define LIGHTMAP_UV " + n2.lightMapUv : "", n2.aoMapUv ? "#define AOMAP_UV " + n2.aoMapUv : "", n2.emissiveMapUv ? "#define EMISSIVEMAP_UV " + n2.emissiveMapUv : "", n2.bumpMapUv ? "#define BUMPMAP_UV " + n2.bumpMapUv : "", n2.normalMapUv ? "#define NORMALMAP_UV " + n2.normalMapUv : "", n2.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + n2.displacementMapUv : "", n2.metalnessMapUv ? "#define METALNESSMAP_UV " + n2.metalnessMapUv : "", n2.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + n2.roughnessMapUv : "", n2.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + n2.anisotropyMapUv : "", n2.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + n2.clearcoatMapUv : "", n2.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + n2.clearcoatNormalMapUv : "", n2.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + n2.clearcoatRoughnessMapUv : "", n2.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + n2.iridescenceMapUv : "", n2.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + n2.iridescenceThicknessMapUv : "", n2.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + n2.sheenColorMapUv : "", n2.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + n2.sheenRoughnessMapUv : "", n2.specularMapUv ? "#define SPECULARMAP_UV " + n2.specularMapUv : "", n2.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + n2.specularColorMapUv : "", n2.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + n2.specularIntensityMapUv : "", n2.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + n2.transmissionMapUv : "", n2.thicknessMapUv ? "#define THICKNESSMAP_UV " + n2.thicknessMapUv : "", n2.vertexTangents && false === n2.flatShading ? "#define USE_TANGENT" : "", n2.vertexColors ? "#define USE_COLOR" : "", n2.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", n2.vertexUv1s ? "#define USE_UV1" : "", n2.vertexUv2s ? "#define USE_UV2" : "", n2.vertexUv3s ? "#define USE_UV3" : "", n2.pointsUvs ? "#define USE_POINTS_UV" : "", n2.flatShading ? "#define FLAT_SHADED" : "", n2.skinning ? "#define USE_SKINNING" : "", n2.morphTargets ? "#define USE_MORPHTARGETS" : "", n2.morphNormals && false === n2.flatShading ? "#define USE_MORPHNORMALS" : "", n2.morphColors ? "#define USE_MORPHCOLORS" : "", n2.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + n2.morphTextureStride : "", n2.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + n2.morphTargetsCount : "", n2.doubleSided ? "#define DOUBLE_SIDED" : "", n2.flipSided ? "#define FLIP_SIDED" : "", n2.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", n2.shadowMapEnabled ? "#define " + l : "", n2.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", n2.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", n2.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", n2.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", "\n"].filter(cl).join("\n"), v = [xl(n2), "#define SHADER_TYPE " + n2.shaderType, "#define SHADER_NAME " + n2.shaderName, m, n2.useFog && n2.fog ? "#define USE_FOG" : "", n2.useFog && n2.fogExp2 ? "#define FOG_EXP2" : "", n2.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", n2.map ? "#define USE_MAP" : "", n2.matcap ? "#define USE_MATCAP" : "", n2.envMap ? "#define USE_ENVMAP" : "", n2.envMap ? "#define " + c : "", n2.envMap ? "#define " + h : "", n2.envMap ? "#define " + u2 : "", d2 ? "#define CUBEUV_TEXEL_WIDTH " + d2.texelWidth : "", d2 ? "#define CUBEUV_TEXEL_HEIGHT " + d2.texelHeight : "", d2 ? "#define CUBEUV_MAX_MIP " + d2.maxMip + ".0" : "", n2.lightMap ? "#define USE_LIGHTMAP" : "", n2.aoMap ? "#define USE_AOMAP" : "", n2.bumpMap ? "#define USE_BUMPMAP" : "", n2.normalMap ? "#define USE_NORMALMAP" : "", n2.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", n2.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", n2.emissiveMap ? "#define USE_EMISSIVEMAP" : "", n2.anisotropy ? "#define USE_ANISOTROPY" : "", n2.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", n2.clearcoat ? "#define USE_CLEARCOAT" : "", n2.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", n2.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", n2.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", n2.dispersion ? "#define USE_DISPERSION" : "", n2.iridescence ? "#define USE_IRIDESCENCE" : "", n2.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", n2.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", n2.specularMap ? "#define USE_SPECULARMAP" : "", n2.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", n2.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", n2.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", n2.metalnessMap ? "#define USE_METALNESSMAP" : "", n2.alphaMap ? "#define USE_ALPHAMAP" : "", n2.alphaTest ? "#define USE_ALPHATEST" : "", n2.alphaHash ? "#define USE_ALPHAHASH" : "", n2.sheen ? "#define USE_SHEEN" : "", n2.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", n2.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", n2.transmission ? "#define USE_TRANSMISSION" : "", n2.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", n2.thicknessMap ? "#define USE_THICKNESSMAP" : "", n2.vertexTangents && false === n2.flatShading ? "#define USE_TANGENT" : "", n2.vertexColors || n2.instancingColor || n2.batchingColor ? "#define USE_COLOR" : "", n2.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", n2.vertexUv1s ? "#define USE_UV1" : "", n2.vertexUv2s ? "#define USE_UV2" : "", n2.vertexUv3s ? "#define USE_UV3" : "", n2.pointsUvs ? "#define USE_POINTS_UV" : "", n2.gradientMap ? "#define USE_GRADIENTMAP" : "", n2.flatShading ? "#define FLAT_SHADED" : "", n2.doubleSided ? "#define DOUBLE_SIDED" : "", n2.flipSided ? "#define FLIP_SIDED" : "", n2.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", n2.shadowMapEnabled ? "#define " + l : "", n2.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", n2.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", n2.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", n2.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", n2.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", n2.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", 0 !== n2.toneMapping ? "#define TONE_MAPPING" : "", 0 !== n2.toneMapping ? ua.tonemapping_pars_fragment : "", 0 !== n2.toneMapping ? al("toneMapping", n2.toneMapping) : "", n2.dithering ? "#define DITHERING" : "", n2.opaque ? "#define OPAQUE" : "", ua.colorspace_pars_fragment, sl("linearToOutputTexel", n2.outputColorSpace), ll(), n2.useDepthPacking ? "#define DEPTH_PACKING " + n2.depthPacking : "", "\n"].filter(cl).join("\n")), a = pl(a), a = hl(a, n2), a = ul(a, n2), o = pl(o), o = hl(o, n2), o = ul(o, n2), a = vl(a), o = vl(o), true !== n2.isRawShaderMaterial && (_ = "#version 300 es\n", g2 = [p2, "#define attribute in", "#define varying out", "#define texture2D texture"].join("\n") + "\n" + g2, v = ["#define varying in", n2.glslVersion === Nn ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", n2.glslVersion === Nn ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join("\n") + "\n" + v);
    const x = _ + g2 + a, y2 = _ + v + o, M3 = el(r, r.VERTEX_SHADER, x), S3 = el(r, r.FRAGMENT_SHADER, y2);
    function b(e3) {
      if (t2.debug.checkShaderErrors) {
        const n3 = r.getProgramInfoLog(f).trim(), i2 = r.getShaderInfoLog(M3).trim(), s2 = r.getShaderInfoLog(S3).trim();
        let a2 = true, o2 = true;
        if (false === r.getProgramParameter(f, r.LINK_STATUS)) if (a2 = false, "function" == typeof t2.debug.onShaderError) t2.debug.onShaderError(r, f, M3, S3);
        else {
          const t3 = rl(r, M3, "vertex"), i3 = rl(r, S3, "fragment");
          console.error("THREE.WebGLProgram: Shader Error " + r.getError() + " - VALIDATE_STATUS " + r.getProgramParameter(f, r.VALIDATE_STATUS) + "\n\nMaterial Name: " + e3.name + "\nMaterial Type: " + e3.type + "\n\nProgram Info Log: " + n3 + "\n" + t3 + "\n" + i3);
        }
        else "" !== n3 ? console.warn("THREE.WebGLProgram: Program Info Log:", n3) : "" !== i2 && "" !== s2 || (o2 = false);
        o2 && (e3.diagnostics = { runnable: a2, programLog: n3, vertexShader: { log: i2, prefix: g2 }, fragmentShader: { log: s2, prefix: v } });
      }
      r.deleteShader(M3), r.deleteShader(S3), T = new tl(r, f), w2 = (function(t3, e4) {
        const n3 = {}, i2 = t3.getProgramParameter(e4, t3.ACTIVE_ATTRIBUTES);
        for (let r2 = 0; r2 < i2; r2++) {
          const i3 = t3.getActiveAttrib(e4, r2), s2 = i3.name;
          let a2 = 1;
          i3.type === t3.FLOAT_MAT2 && (a2 = 2), i3.type === t3.FLOAT_MAT3 && (a2 = 3), i3.type === t3.FLOAT_MAT4 && (a2 = 4), n3[s2] = { type: i3.type, location: t3.getAttribLocation(e4, s2), locationSize: a2 };
        }
        return n3;
      })(r, f);
    }
    let T, w2;
    r.attachShader(f, M3), r.attachShader(f, S3), void 0 !== n2.index0AttributeName ? r.bindAttribLocation(f, 0, n2.index0AttributeName) : true === n2.morphTargets && r.bindAttribLocation(f, 0, "position"), r.linkProgram(f), this.getUniforms = function() {
      return void 0 === T && b(this), T;
    }, this.getAttributes = function() {
      return void 0 === w2 && b(this), w2;
    };
    let E2 = false === n2.rendererExtensionParallelShaderCompile;
    return this.isReady = function() {
      return false === E2 && (E2 = r.getProgramParameter(f, 37297)), E2;
    }, this.destroy = function() {
      i.releaseStatesOfProgram(this), r.deleteProgram(f), this.program = void 0;
    }, this.type = n2.shaderType, this.name = n2.shaderName, this.id = nl++, this.cacheKey = e2, this.usedTimes = 1, this.program = f, this.vertexShader = M3, this.fragmentShader = S3, this;
  }
  var Ml = 0;
  var Sl = class {
    constructor() {
      this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
    }
    update(t2) {
      const e2 = t2.vertexShader, n2 = t2.fragmentShader, i = this._getShaderStage(e2), r = this._getShaderStage(n2), s = this._getShaderCacheForMaterial(t2);
      return false === s.has(i) && (s.add(i), i.usedTimes++), false === s.has(r) && (s.add(r), r.usedTimes++), this;
    }
    remove(t2) {
      const e2 = this.materialCache.get(t2);
      for (const t3 of e2) t3.usedTimes--, 0 === t3.usedTimes && this.shaderCache.delete(t3.code);
      return this.materialCache.delete(t2), this;
    }
    getVertexShaderID(t2) {
      return this._getShaderStage(t2.vertexShader).id;
    }
    getFragmentShaderID(t2) {
      return this._getShaderStage(t2.fragmentShader).id;
    }
    dispose() {
      this.shaderCache.clear(), this.materialCache.clear();
    }
    _getShaderCacheForMaterial(t2) {
      const e2 = this.materialCache;
      let n2 = e2.get(t2);
      return void 0 === n2 && (n2 = /* @__PURE__ */ new Set(), e2.set(t2, n2)), n2;
    }
    _getShaderStage(t2) {
      const e2 = this.shaderCache;
      let n2 = e2.get(t2);
      return void 0 === n2 && (n2 = new bl(t2), e2.set(t2, n2)), n2;
    }
  };
  var bl = class {
    constructor(t2) {
      this.id = Ml++, this.code = t2, this.usedTimes = 0;
    }
  };
  function Tl(t2, e2, n2, i, r, s, a) {
    const o = new gr(), l = new Sl(), c = /* @__PURE__ */ new Set(), h = [], u2 = r.logarithmicDepthBuffer, d2 = r.vertexTextures;
    let p2 = r.precision;
    const m = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
    function f(t3) {
      return c.add(t3), 0 === t3 ? "uv" : `uv${t3}`;
    }
    return { getParameters: function(s2, o2, h2, g2, v) {
      const _ = g2.fog, x = v.geometry, y2 = s2.isMeshStandardMaterial ? g2.environment : null, M3 = (s2.isMeshStandardMaterial ? n2 : e2).get(s2.envMap || y2), S3 = M3 && M3.mapping === dt ? M3.image.height : null, b = m[s2.type];
      null !== s2.precision && (p2 = r.getMaxPrecision(s2.precision), p2 !== s2.precision && console.warn("THREE.WebGLProgram.getParameters:", s2.precision, "not supported, using", p2, "instead."));
      const T = x.morphAttributes.position || x.morphAttributes.normal || x.morphAttributes.color, w2 = void 0 !== T ? T.length : 0;
      let E2, A2, R2, C3, I2 = 0;
      if (void 0 !== x.morphAttributes.position && (I2 = 1), void 0 !== x.morphAttributes.normal && (I2 = 2), void 0 !== x.morphAttributes.color && (I2 = 3), b) {
        const t3 = pa[b];
        E2 = t3.vertexShader, A2 = t3.fragmentShader;
      } else E2 = s2.vertexShader, A2 = s2.fragmentShader, l.update(s2), R2 = l.getVertexShaderID(s2), C3 = l.getFragmentShaderID(s2);
      const P2 = t2.getRenderTarget(), L2 = t2.state.buffers.depth.getReversed(), U2 = true === v.isInstancedMesh, D2 = true === v.isBatchedMesh, N2 = !!s2.map, O2 = !!s2.matcap, F2 = !!M3, B3 = !!s2.aoMap, z2 = !!s2.lightMap, k2 = !!s2.bumpMap, V2 = !!s2.normalMap, H2 = !!s2.displacementMap, G2 = !!s2.emissiveMap, W2 = !!s2.metalnessMap, X2 = !!s2.roughnessMap, j2 = s2.anisotropy > 0, q2 = s2.clearcoat > 0, Y = s2.dispersion > 0, Z = s2.iridescence > 0, J = s2.sheen > 0, K = s2.transmission > 0, $2 = j2 && !!s2.anisotropyMap, Q = q2 && !!s2.clearcoatMap, tt = q2 && !!s2.clearcoatNormalMap, et = q2 && !!s2.clearcoatRoughnessMap, nt = Z && !!s2.iridescenceMap, it = Z && !!s2.iridescenceThicknessMap, rt = J && !!s2.sheenColorMap, st = J && !!s2.sheenRoughnessMap, at = !!s2.specularMap, ot2 = !!s2.specularColorMap, lt2 = !!s2.specularIntensityMap, ct2 = K && !!s2.transmissionMap, ht2 = K && !!s2.thicknessMap, ut2 = !!s2.gradientMap, pt2 = !!s2.alphaMap, mt2 = s2.alphaTest > 0, ft2 = !!s2.alphaHash, gt2 = !!s2.extensions;
      let vt2 = 0;
      s2.toneMapped && (null !== P2 && true !== P2.isXRRenderTarget || (vt2 = t2.toneMapping));
      const _t = { shaderID: b, shaderType: s2.type, shaderName: s2.name, vertexShader: E2, fragmentShader: A2, defines: s2.defines, customVertexShaderID: R2, customFragmentShaderID: C3, isRawShaderMaterial: true === s2.isRawShaderMaterial, glslVersion: s2.glslVersion, precision: p2, batching: D2, batchingColor: D2 && null !== v._colorsTexture, instancing: U2, instancingColor: U2 && null !== v.instanceColor, instancingMorph: U2 && null !== v.morphTexture, supportsVertexTextures: d2, outputColorSpace: null === P2 ? t2.outputColorSpace : true === P2.isXRRenderTarget ? P2.texture.colorSpace : Ke, alphaToCoverage: !!s2.alphaToCoverage, map: N2, matcap: O2, envMap: F2, envMapMode: F2 && M3.mapping, envMapCubeUVHeight: S3, aoMap: B3, lightMap: z2, bumpMap: k2, normalMap: V2, displacementMap: d2 && H2, emissiveMap: G2, normalMapObjectSpace: V2 && 1 === s2.normalMapType, normalMapTangentSpace: V2 && 0 === s2.normalMapType, metalnessMap: W2, roughnessMap: X2, anisotropy: j2, anisotropyMap: $2, clearcoat: q2, clearcoatMap: Q, clearcoatNormalMap: tt, clearcoatRoughnessMap: et, dispersion: Y, iridescence: Z, iridescenceMap: nt, iridescenceThicknessMap: it, sheen: J, sheenColorMap: rt, sheenRoughnessMap: st, specularMap: at, specularColorMap: ot2, specularIntensityMap: lt2, transmission: K, transmissionMap: ct2, thicknessMap: ht2, gradientMap: ut2, opaque: false === s2.transparent && 1 === s2.blending && false === s2.alphaToCoverage, alphaMap: pt2, alphaTest: mt2, alphaHash: ft2, combine: s2.combine, mapUv: N2 && f(s2.map.channel), aoMapUv: B3 && f(s2.aoMap.channel), lightMapUv: z2 && f(s2.lightMap.channel), bumpMapUv: k2 && f(s2.bumpMap.channel), normalMapUv: V2 && f(s2.normalMap.channel), displacementMapUv: H2 && f(s2.displacementMap.channel), emissiveMapUv: G2 && f(s2.emissiveMap.channel), metalnessMapUv: W2 && f(s2.metalnessMap.channel), roughnessMapUv: X2 && f(s2.roughnessMap.channel), anisotropyMapUv: $2 && f(s2.anisotropyMap.channel), clearcoatMapUv: Q && f(s2.clearcoatMap.channel), clearcoatNormalMapUv: tt && f(s2.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: et && f(s2.clearcoatRoughnessMap.channel), iridescenceMapUv: nt && f(s2.iridescenceMap.channel), iridescenceThicknessMapUv: it && f(s2.iridescenceThicknessMap.channel), sheenColorMapUv: rt && f(s2.sheenColorMap.channel), sheenRoughnessMapUv: st && f(s2.sheenRoughnessMap.channel), specularMapUv: at && f(s2.specularMap.channel), specularColorMapUv: ot2 && f(s2.specularColorMap.channel), specularIntensityMapUv: lt2 && f(s2.specularIntensityMap.channel), transmissionMapUv: ct2 && f(s2.transmissionMap.channel), thicknessMapUv: ht2 && f(s2.thicknessMap.channel), alphaMapUv: pt2 && f(s2.alphaMap.channel), vertexTangents: !!x.attributes.tangent && (V2 || j2), vertexColors: s2.vertexColors, vertexAlphas: true === s2.vertexColors && !!x.attributes.color && 4 === x.attributes.color.itemSize, pointsUvs: true === v.isPoints && !!x.attributes.uv && (N2 || pt2), fog: !!_, useFog: true === s2.fog, fogExp2: !!_ && _.isFogExp2, flatShading: true === s2.flatShading, sizeAttenuation: true === s2.sizeAttenuation, logarithmicDepthBuffer: u2, reverseDepthBuffer: L2, skinning: true === v.isSkinnedMesh, morphTargets: void 0 !== x.morphAttributes.position, morphNormals: void 0 !== x.morphAttributes.normal, morphColors: void 0 !== x.morphAttributes.color, morphTargetsCount: w2, morphTextureStride: I2, numDirLights: o2.directional.length, numPointLights: o2.point.length, numSpotLights: o2.spot.length, numSpotLightMaps: o2.spotLightMap.length, numRectAreaLights: o2.rectArea.length, numHemiLights: o2.hemi.length, numDirLightShadows: o2.directionalShadowMap.length, numPointLightShadows: o2.pointShadowMap.length, numSpotLightShadows: o2.spotShadowMap.length, numSpotLightShadowsWithMaps: o2.numSpotLightShadowsWithMaps, numLightProbes: o2.numLightProbes, numClippingPlanes: a.numPlanes, numClipIntersection: a.numIntersection, dithering: s2.dithering, shadowMapEnabled: t2.shadowMap.enabled && h2.length > 0, shadowMapType: t2.shadowMap.type, toneMapping: vt2, decodeVideoTexture: N2 && true === s2.map.isVideoTexture && ai.getTransfer(s2.map.colorSpace) === Qe, decodeVideoTextureEmissive: G2 && true === s2.emissiveMap.isVideoTexture && ai.getTransfer(s2.emissiveMap.colorSpace) === Qe, premultipliedAlpha: s2.premultipliedAlpha, doubleSided: 2 === s2.side, flipSided: 1 === s2.side, useDepthPacking: s2.depthPacking >= 0, depthPacking: s2.depthPacking || 0, index0AttributeName: s2.index0AttributeName, extensionClipCullDistance: gt2 && true === s2.extensions.clipCullDistance && i.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (gt2 && true === s2.extensions.multiDraw || D2) && i.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: i.has("KHR_parallel_shader_compile"), customProgramCacheKey: s2.customProgramCacheKey() };
      return _t.vertexUv1s = c.has(1), _t.vertexUv2s = c.has(2), _t.vertexUv3s = c.has(3), c.clear(), _t;
    }, getProgramCacheKey: function(e3) {
      const n3 = [];
      if (e3.shaderID ? n3.push(e3.shaderID) : (n3.push(e3.customVertexShaderID), n3.push(e3.customFragmentShaderID)), void 0 !== e3.defines) for (const t3 in e3.defines) n3.push(t3), n3.push(e3.defines[t3]);
      return false === e3.isRawShaderMaterial && (!(function(t3, e4) {
        t3.push(e4.precision), t3.push(e4.outputColorSpace), t3.push(e4.envMapMode), t3.push(e4.envMapCubeUVHeight), t3.push(e4.mapUv), t3.push(e4.alphaMapUv), t3.push(e4.lightMapUv), t3.push(e4.aoMapUv), t3.push(e4.bumpMapUv), t3.push(e4.normalMapUv), t3.push(e4.displacementMapUv), t3.push(e4.emissiveMapUv), t3.push(e4.metalnessMapUv), t3.push(e4.roughnessMapUv), t3.push(e4.anisotropyMapUv), t3.push(e4.clearcoatMapUv), t3.push(e4.clearcoatNormalMapUv), t3.push(e4.clearcoatRoughnessMapUv), t3.push(e4.iridescenceMapUv), t3.push(e4.iridescenceThicknessMapUv), t3.push(e4.sheenColorMapUv), t3.push(e4.sheenRoughnessMapUv), t3.push(e4.specularMapUv), t3.push(e4.specularColorMapUv), t3.push(e4.specularIntensityMapUv), t3.push(e4.transmissionMapUv), t3.push(e4.thicknessMapUv), t3.push(e4.combine), t3.push(e4.fogExp2), t3.push(e4.sizeAttenuation), t3.push(e4.morphTargetsCount), t3.push(e4.morphAttributeCount), t3.push(e4.numDirLights), t3.push(e4.numPointLights), t3.push(e4.numSpotLights), t3.push(e4.numSpotLightMaps), t3.push(e4.numHemiLights), t3.push(e4.numRectAreaLights), t3.push(e4.numDirLightShadows), t3.push(e4.numPointLightShadows), t3.push(e4.numSpotLightShadows), t3.push(e4.numSpotLightShadowsWithMaps), t3.push(e4.numLightProbes), t3.push(e4.shadowMapType), t3.push(e4.toneMapping), t3.push(e4.numClippingPlanes), t3.push(e4.numClipIntersection), t3.push(e4.depthPacking);
      })(n3, e3), (function(t3, e4) {
        o.disableAll(), e4.supportsVertexTextures && o.enable(0);
        e4.instancing && o.enable(1);
        e4.instancingColor && o.enable(2);
        e4.instancingMorph && o.enable(3);
        e4.matcap && o.enable(4);
        e4.envMap && o.enable(5);
        e4.normalMapObjectSpace && o.enable(6);
        e4.normalMapTangentSpace && o.enable(7);
        e4.clearcoat && o.enable(8);
        e4.iridescence && o.enable(9);
        e4.alphaTest && o.enable(10);
        e4.vertexColors && o.enable(11);
        e4.vertexAlphas && o.enable(12);
        e4.vertexUv1s && o.enable(13);
        e4.vertexUv2s && o.enable(14);
        e4.vertexUv3s && o.enable(15);
        e4.vertexTangents && o.enable(16);
        e4.anisotropy && o.enable(17);
        e4.alphaHash && o.enable(18);
        e4.batching && o.enable(19);
        e4.dispersion && o.enable(20);
        e4.batchingColor && o.enable(21);
        t3.push(o.mask), o.disableAll(), e4.fog && o.enable(0);
        e4.useFog && o.enable(1);
        e4.flatShading && o.enable(2);
        e4.logarithmicDepthBuffer && o.enable(3);
        e4.reverseDepthBuffer && o.enable(4);
        e4.skinning && o.enable(5);
        e4.morphTargets && o.enable(6);
        e4.morphNormals && o.enable(7);
        e4.morphColors && o.enable(8);
        e4.premultipliedAlpha && o.enable(9);
        e4.shadowMapEnabled && o.enable(10);
        e4.doubleSided && o.enable(11);
        e4.flipSided && o.enable(12);
        e4.useDepthPacking && o.enable(13);
        e4.dithering && o.enable(14);
        e4.transmission && o.enable(15);
        e4.sheen && o.enable(16);
        e4.opaque && o.enable(17);
        e4.pointsUvs && o.enable(18);
        e4.decodeVideoTexture && o.enable(19);
        e4.decodeVideoTextureEmissive && o.enable(20);
        e4.alphaToCoverage && o.enable(21);
        t3.push(o.mask);
      })(n3, e3), n3.push(t2.outputColorSpace)), n3.push(e3.customProgramCacheKey), n3.join();
    }, getUniforms: function(t3) {
      const e3 = m[t3.type];
      let n3;
      if (e3) {
        const t4 = pa[e3];
        n3 = Ws.clone(t4.uniforms);
      } else n3 = t3.uniforms;
      return n3;
    }, acquireProgram: function(e3, n3) {
      let i2;
      for (let t3 = 0, e4 = h.length; t3 < e4; t3++) {
        const e5 = h[t3];
        if (e5.cacheKey === n3) {
          i2 = e5, ++i2.usedTimes;
          break;
        }
      }
      return void 0 === i2 && (i2 = new yl(t2, n3, e3, s), h.push(i2)), i2;
    }, releaseProgram: function(t3) {
      if (0 == --t3.usedTimes) {
        const e3 = h.indexOf(t3);
        h[e3] = h[h.length - 1], h.pop(), t3.destroy();
      }
    }, releaseShaderCache: function(t3) {
      l.remove(t3);
    }, programs: h, dispose: function() {
      l.dispose();
    } };
  }
  function wl() {
    let t2 = /* @__PURE__ */ new WeakMap();
    return { has: function(e2) {
      return t2.has(e2);
    }, get: function(e2) {
      let n2 = t2.get(e2);
      return void 0 === n2 && (n2 = {}, t2.set(e2, n2)), n2;
    }, remove: function(e2) {
      t2.delete(e2);
    }, update: function(e2, n2, i) {
      t2.get(e2)[n2] = i;
    }, dispose: function() {
      t2 = /* @__PURE__ */ new WeakMap();
    } };
  }
  function El(t2, e2) {
    return t2.groupOrder !== e2.groupOrder ? t2.groupOrder - e2.groupOrder : t2.renderOrder !== e2.renderOrder ? t2.renderOrder - e2.renderOrder : t2.material.id !== e2.material.id ? t2.material.id - e2.material.id : t2.z !== e2.z ? t2.z - e2.z : t2.id - e2.id;
  }
  function Al(t2, e2) {
    return t2.groupOrder !== e2.groupOrder ? t2.groupOrder - e2.groupOrder : t2.renderOrder !== e2.renderOrder ? t2.renderOrder - e2.renderOrder : t2.z !== e2.z ? e2.z - t2.z : t2.id - e2.id;
  }
  function Rl() {
    const t2 = [];
    let e2 = 0;
    const n2 = [], i = [], r = [];
    function s(n3, i2, r2, s2, a, o) {
      let l = t2[e2];
      return void 0 === l ? (l = { id: n3.id, object: n3, geometry: i2, material: r2, groupOrder: s2, renderOrder: n3.renderOrder, z: a, group: o }, t2[e2] = l) : (l.id = n3.id, l.object = n3, l.geometry = i2, l.material = r2, l.groupOrder = s2, l.renderOrder = n3.renderOrder, l.z = a, l.group = o), e2++, l;
    }
    return { opaque: n2, transmissive: i, transparent: r, init: function() {
      e2 = 0, n2.length = 0, i.length = 0, r.length = 0;
    }, push: function(t3, e3, a, o, l, c) {
      const h = s(t3, e3, a, o, l, c);
      a.transmission > 0 ? i.push(h) : true === a.transparent ? r.push(h) : n2.push(h);
    }, unshift: function(t3, e3, a, o, l, c) {
      const h = s(t3, e3, a, o, l, c);
      a.transmission > 0 ? i.unshift(h) : true === a.transparent ? r.unshift(h) : n2.unshift(h);
    }, finish: function() {
      for (let n3 = e2, i2 = t2.length; n3 < i2; n3++) {
        const e3 = t2[n3];
        if (null === e3.id) break;
        e3.id = null, e3.object = null, e3.geometry = null, e3.material = null, e3.group = null;
      }
    }, sort: function(t3, e3) {
      n2.length > 1 && n2.sort(t3 || El), i.length > 1 && i.sort(e3 || Al), r.length > 1 && r.sort(e3 || Al);
    } };
  }
  function Cl() {
    let t2 = /* @__PURE__ */ new WeakMap();
    return { get: function(e2, n2) {
      const i = t2.get(e2);
      let r;
      return void 0 === i ? (r = new Rl(), t2.set(e2, [r])) : n2 >= i.length ? (r = new Rl(), i.push(r)) : r = i[n2], r;
    }, dispose: function() {
      t2 = /* @__PURE__ */ new WeakMap();
    } };
  }
  function Il() {
    const t2 = {};
    return { get: function(e2) {
      if (void 0 !== t2[e2.id]) return t2[e2.id];
      let n2;
      switch (e2.type) {
        case "DirectionalLight":
          n2 = { direction: new Ci(), color: new Kr() };
          break;
        case "SpotLight":
          n2 = { position: new Ci(), direction: new Ci(), color: new Kr(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
          break;
        case "PointLight":
          n2 = { position: new Ci(), color: new Kr(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          n2 = { direction: new Ci(), skyColor: new Kr(), groundColor: new Kr() };
          break;
        case "RectAreaLight":
          n2 = { color: new Kr(), position: new Ci(), halfWidth: new Ci(), halfHeight: new Ci() };
      }
      return t2[e2.id] = n2, n2;
    } };
  }
  var Pl = 0;
  function Ll(t2, e2) {
    return (e2.castShadow ? 2 : 0) - (t2.castShadow ? 2 : 0) + (e2.map ? 1 : 0) - (t2.map ? 1 : 0);
  }
  function Ul(t2) {
    const e2 = new Il(), n2 = /* @__PURE__ */ (function() {
      const t3 = {};
      return { get: function(e3) {
        if (void 0 !== t3[e3.id]) return t3[e3.id];
        let n3;
        switch (e3.type) {
          case "DirectionalLight":
          case "SpotLight":
            n3 = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Jn() };
            break;
          case "PointLight":
            n3 = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Jn(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        }
        return t3[e3.id] = n3, n3;
      } };
    })(), i = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
    for (let t3 = 0; t3 < 9; t3++) i.probe.push(new Ci());
    const r = new Ci(), s = new sr(), a = new sr();
    return { setup: function(r2) {
      let s2 = 0, a2 = 0, o = 0;
      for (let t3 = 0; t3 < 9; t3++) i.probe[t3].set(0, 0, 0);
      let l = 0, c = 0, h = 0, u2 = 0, d2 = 0, p2 = 0, m = 0, f = 0, g2 = 0, v = 0, _ = 0;
      r2.sort(Ll);
      for (let t3 = 0, x2 = r2.length; t3 < x2; t3++) {
        const x3 = r2[t3], y2 = x3.color, M3 = x3.intensity, S3 = x3.distance, b = x3.shadow && x3.shadow.map ? x3.shadow.map.texture : null;
        if (x3.isAmbientLight) s2 += y2.r * M3, a2 += y2.g * M3, o += y2.b * M3;
        else if (x3.isLightProbe) {
          for (let t4 = 0; t4 < 9; t4++) i.probe[t4].addScaledVector(x3.sh.coefficients[t4], M3);
          _++;
        } else if (x3.isDirectionalLight) {
          const t4 = e2.get(x3);
          if (t4.color.copy(x3.color).multiplyScalar(x3.intensity), x3.castShadow) {
            const t5 = x3.shadow, e3 = n2.get(x3);
            e3.shadowIntensity = t5.intensity, e3.shadowBias = t5.bias, e3.shadowNormalBias = t5.normalBias, e3.shadowRadius = t5.radius, e3.shadowMapSize = t5.mapSize, i.directionalShadow[l] = e3, i.directionalShadowMap[l] = b, i.directionalShadowMatrix[l] = x3.shadow.matrix, p2++;
          }
          i.directional[l] = t4, l++;
        } else if (x3.isSpotLight) {
          const t4 = e2.get(x3);
          t4.position.setFromMatrixPosition(x3.matrixWorld), t4.color.copy(y2).multiplyScalar(M3), t4.distance = S3, t4.coneCos = Math.cos(x3.angle), t4.penumbraCos = Math.cos(x3.angle * (1 - x3.penumbra)), t4.decay = x3.decay, i.spot[h] = t4;
          const r3 = x3.shadow;
          if (x3.map && (i.spotLightMap[g2] = x3.map, g2++, r3.updateMatrices(x3), x3.castShadow && v++), i.spotLightMatrix[h] = r3.matrix, x3.castShadow) {
            const t5 = n2.get(x3);
            t5.shadowIntensity = r3.intensity, t5.shadowBias = r3.bias, t5.shadowNormalBias = r3.normalBias, t5.shadowRadius = r3.radius, t5.shadowMapSize = r3.mapSize, i.spotShadow[h] = t5, i.spotShadowMap[h] = b, f++;
          }
          h++;
        } else if (x3.isRectAreaLight) {
          const t4 = e2.get(x3);
          t4.color.copy(y2).multiplyScalar(M3), t4.halfWidth.set(0.5 * x3.width, 0, 0), t4.halfHeight.set(0, 0.5 * x3.height, 0), i.rectArea[u2] = t4, u2++;
        } else if (x3.isPointLight) {
          const t4 = e2.get(x3);
          if (t4.color.copy(x3.color).multiplyScalar(x3.intensity), t4.distance = x3.distance, t4.decay = x3.decay, x3.castShadow) {
            const t5 = x3.shadow, e3 = n2.get(x3);
            e3.shadowIntensity = t5.intensity, e3.shadowBias = t5.bias, e3.shadowNormalBias = t5.normalBias, e3.shadowRadius = t5.radius, e3.shadowMapSize = t5.mapSize, e3.shadowCameraNear = t5.camera.near, e3.shadowCameraFar = t5.camera.far, i.pointShadow[c] = e3, i.pointShadowMap[c] = b, i.pointShadowMatrix[c] = x3.shadow.matrix, m++;
          }
          i.point[c] = t4, c++;
        } else if (x3.isHemisphereLight) {
          const t4 = e2.get(x3);
          t4.skyColor.copy(x3.color).multiplyScalar(M3), t4.groundColor.copy(x3.groundColor).multiplyScalar(M3), i.hemi[d2] = t4, d2++;
        }
      }
      u2 > 0 && (true === t2.has("OES_texture_float_linear") ? (i.rectAreaLTC1 = da.LTC_FLOAT_1, i.rectAreaLTC2 = da.LTC_FLOAT_2) : (i.rectAreaLTC1 = da.LTC_HALF_1, i.rectAreaLTC2 = da.LTC_HALF_2)), i.ambient[0] = s2, i.ambient[1] = a2, i.ambient[2] = o;
      const x = i.hash;
      x.directionalLength === l && x.pointLength === c && x.spotLength === h && x.rectAreaLength === u2 && x.hemiLength === d2 && x.numDirectionalShadows === p2 && x.numPointShadows === m && x.numSpotShadows === f && x.numSpotMaps === g2 && x.numLightProbes === _ || (i.directional.length = l, i.spot.length = h, i.rectArea.length = u2, i.point.length = c, i.hemi.length = d2, i.directionalShadow.length = p2, i.directionalShadowMap.length = p2, i.pointShadow.length = m, i.pointShadowMap.length = m, i.spotShadow.length = f, i.spotShadowMap.length = f, i.directionalShadowMatrix.length = p2, i.pointShadowMatrix.length = m, i.spotLightMatrix.length = f + g2 - v, i.spotLightMap.length = g2, i.numSpotLightShadowsWithMaps = v, i.numLightProbes = _, x.directionalLength = l, x.pointLength = c, x.spotLength = h, x.rectAreaLength = u2, x.hemiLength = d2, x.numDirectionalShadows = p2, x.numPointShadows = m, x.numSpotShadows = f, x.numSpotMaps = g2, x.numLightProbes = _, i.version = Pl++);
    }, setupView: function(t3, e3) {
      let n3 = 0, o = 0, l = 0, c = 0, h = 0;
      const u2 = e3.matrixWorldInverse;
      for (let e4 = 0, d2 = t3.length; e4 < d2; e4++) {
        const d3 = t3[e4];
        if (d3.isDirectionalLight) {
          const t4 = i.directional[n3];
          t4.direction.setFromMatrixPosition(d3.matrixWorld), r.setFromMatrixPosition(d3.target.matrixWorld), t4.direction.sub(r), t4.direction.transformDirection(u2), n3++;
        } else if (d3.isSpotLight) {
          const t4 = i.spot[l];
          t4.position.setFromMatrixPosition(d3.matrixWorld), t4.position.applyMatrix4(u2), t4.direction.setFromMatrixPosition(d3.matrixWorld), r.setFromMatrixPosition(d3.target.matrixWorld), t4.direction.sub(r), t4.direction.transformDirection(u2), l++;
        } else if (d3.isRectAreaLight) {
          const t4 = i.rectArea[c];
          t4.position.setFromMatrixPosition(d3.matrixWorld), t4.position.applyMatrix4(u2), a.identity(), s.copy(d3.matrixWorld), s.premultiply(u2), a.extractRotation(s), t4.halfWidth.set(0.5 * d3.width, 0, 0), t4.halfHeight.set(0, 0.5 * d3.height, 0), t4.halfWidth.applyMatrix4(a), t4.halfHeight.applyMatrix4(a), c++;
        } else if (d3.isPointLight) {
          const t4 = i.point[o];
          t4.position.setFromMatrixPosition(d3.matrixWorld), t4.position.applyMatrix4(u2), o++;
        } else if (d3.isHemisphereLight) {
          const t4 = i.hemi[h];
          t4.direction.setFromMatrixPosition(d3.matrixWorld), t4.direction.transformDirection(u2), h++;
        }
      }
    }, state: i };
  }
  function Dl(t2) {
    const e2 = new Ul(t2), n2 = [], i = [];
    const r = { lightsArray: n2, shadowsArray: i, camera: null, lights: e2, transmissionRenderTarget: {} };
    return { init: function(t3) {
      r.camera = t3, n2.length = 0, i.length = 0;
    }, state: r, setupLights: function() {
      e2.setup(n2);
    }, setupLightsView: function(t3) {
      e2.setupView(n2, t3);
    }, pushLight: function(t3) {
      n2.push(t3);
    }, pushShadow: function(t3) {
      i.push(t3);
    } };
  }
  function Nl(t2) {
    let e2 = /* @__PURE__ */ new WeakMap();
    return { get: function(n2, i = 0) {
      const r = e2.get(n2);
      let s;
      return void 0 === r ? (s = new Dl(t2), e2.set(n2, [s])) : i >= r.length ? (s = new Dl(t2), r.push(s)) : s = r[i], s;
    }, dispose: function() {
      e2 = /* @__PURE__ */ new WeakMap();
    } };
  }
  var Ol = class extends ts {
    static get type() {
      return "MeshDepthMaterial";
    }
    constructor(t2) {
      super(), this.isMeshDepthMaterial = true, this.depthPacking = 3200, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(t2);
    }
    copy(t2) {
      return super.copy(t2), this.depthPacking = t2.depthPacking, this.map = t2.map, this.alphaMap = t2.alphaMap, this.displacementMap = t2.displacementMap, this.displacementScale = t2.displacementScale, this.displacementBias = t2.displacementBias, this.wireframe = t2.wireframe, this.wireframeLinewidth = t2.wireframeLinewidth, this;
    }
  };
  var Fl = class extends ts {
    static get type() {
      return "MeshDistanceMaterial";
    }
    constructor(t2) {
      super(), this.isMeshDistanceMaterial = true, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t2);
    }
    copy(t2) {
      return super.copy(t2), this.map = t2.map, this.alphaMap = t2.alphaMap, this.displacementMap = t2.displacementMap, this.displacementScale = t2.displacementScale, this.displacementBias = t2.displacementBias, this;
    }
  };
  function Bl(t2, e2, n2) {
    let i = new oa();
    const r = new Jn(), s = new Jn(), a = new Mi(), o = new Ol({ depthPacking: 3201 }), l = new Fl(), c = {}, h = n2.maxTextureSize, m = { [u]: 1, [d]: 0, [p]: 2 }, f = new Xs({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new Jn() }, radius: { value: 4 } }, vertexShader: "void main() {\n	gl_Position = vec4( position, 1.0 );\n}", fragmentShader: "uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n	const float samples = float( VSM_SAMPLES );\n	float mean = 0.0;\n	float squared_mean = 0.0;\n	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n	for ( float i = 0.0; i < samples; i ++ ) {\n		float uvOffset = uvStart + i * uvStride;\n		#ifdef HORIZONTAL_PASS\n			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );\n			mean += distribution.x;\n			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n		#else\n			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );\n			mean += depth;\n			squared_mean += depth * depth;\n		#endif\n	}\n	mean = mean / samples;\n	squared_mean = squared_mean / samples;\n	float std_dev = sqrt( squared_mean - mean * mean );\n	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}" }), g2 = f.clone();
    g2.defines.HORIZONTAL_PASS = 1;
    const v = new Es();
    v.setAttribute("position", new cs(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
    const _ = new Bs(v, f), x = this;
    this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = 1;
    let y2 = this.type;
    function M3(n3, i2) {
      const s2 = e2.update(_);
      f.defines.VSM_SAMPLES !== n3.blurSamples && (f.defines.VSM_SAMPLES = n3.blurSamples, g2.defines.VSM_SAMPLES = n3.blurSamples, f.needsUpdate = true, g2.needsUpdate = true), null === n3.mapPass && (n3.mapPass = new bi(r.x, r.y)), f.uniforms.shadow_pass.value = n3.map.texture, f.uniforms.resolution.value = n3.mapSize, f.uniforms.radius.value = n3.radius, t2.setRenderTarget(n3.mapPass), t2.clear(), t2.renderBufferDirect(i2, null, s2, f, _, null), g2.uniforms.shadow_pass.value = n3.mapPass.texture, g2.uniforms.resolution.value = n3.mapSize, g2.uniforms.radius.value = n3.radius, t2.setRenderTarget(n3.map), t2.clear(), t2.renderBufferDirect(i2, null, s2, g2, _, null);
    }
    function S3(e3, n3, i2, r2) {
      let s2 = null;
      const a2 = true === i2.isPointLight ? e3.customDistanceMaterial : e3.customDepthMaterial;
      if (void 0 !== a2) s2 = a2;
      else if (s2 = true === i2.isPointLight ? l : o, t2.localClippingEnabled && true === n3.clipShadows && Array.isArray(n3.clippingPlanes) && 0 !== n3.clippingPlanes.length || n3.displacementMap && 0 !== n3.displacementScale || n3.alphaMap && n3.alphaTest > 0 || n3.map && n3.alphaTest > 0) {
        const t3 = s2.uuid, e4 = n3.uuid;
        let i3 = c[t3];
        void 0 === i3 && (i3 = {}, c[t3] = i3);
        let r3 = i3[e4];
        void 0 === r3 && (r3 = s2.clone(), i3[e4] = r3, n3.addEventListener("dispose", T)), s2 = r3;
      }
      if (s2.visible = n3.visible, s2.wireframe = n3.wireframe, s2.side = 3 === r2 ? null !== n3.shadowSide ? n3.shadowSide : n3.side : null !== n3.shadowSide ? n3.shadowSide : m[n3.side], s2.alphaMap = n3.alphaMap, s2.alphaTest = n3.alphaTest, s2.map = n3.map, s2.clipShadows = n3.clipShadows, s2.clippingPlanes = n3.clippingPlanes, s2.clipIntersection = n3.clipIntersection, s2.displacementMap = n3.displacementMap, s2.displacementScale = n3.displacementScale, s2.displacementBias = n3.displacementBias, s2.wireframeLinewidth = n3.wireframeLinewidth, s2.linewidth = n3.linewidth, true === i2.isPointLight && true === s2.isMeshDistanceMaterial) {
        t2.properties.get(s2).light = i2;
      }
      return s2;
    }
    function b(n3, r2, s2, a2, o2) {
      if (false === n3.visible) return;
      if (n3.layers.test(r2.layers) && (n3.isMesh || n3.isLine || n3.isPoints) && (n3.castShadow || n3.receiveShadow && 3 === o2) && (!n3.frustumCulled || i.intersectsObject(n3))) {
        n3.modelViewMatrix.multiplyMatrices(s2.matrixWorldInverse, n3.matrixWorld);
        const i2 = e2.update(n3), l3 = n3.material;
        if (Array.isArray(l3)) {
          const e3 = i2.groups;
          for (let c2 = 0, h2 = e3.length; c2 < h2; c2++) {
            const h3 = e3[c2], u2 = l3[h3.materialIndex];
            if (u2 && u2.visible) {
              const e4 = S3(n3, u2, a2, o2);
              n3.onBeforeShadow(t2, n3, r2, s2, i2, e4, h3), t2.renderBufferDirect(s2, null, i2, e4, n3, h3), n3.onAfterShadow(t2, n3, r2, s2, i2, e4, h3);
            }
          }
        } else if (l3.visible) {
          const e3 = S3(n3, l3, a2, o2);
          n3.onBeforeShadow(t2, n3, r2, s2, i2, e3, null), t2.renderBufferDirect(s2, null, i2, e3, n3, null), n3.onAfterShadow(t2, n3, r2, s2, i2, e3, null);
        }
      }
      const l2 = n3.children;
      for (let t3 = 0, e3 = l2.length; t3 < e3; t3++) b(l2[t3], r2, s2, a2, o2);
    }
    function T(t3) {
      t3.target.removeEventListener("dispose", T);
      for (const e3 in c) {
        const n3 = c[e3], i2 = t3.target.uuid;
        if (i2 in n3) {
          n3[i2].dispose(), delete n3[i2];
        }
      }
    }
    this.render = function(e3, n3, o2) {
      if (false === x.enabled) return;
      if (false === x.autoUpdate && false === x.needsUpdate) return;
      if (0 === e3.length) return;
      const l2 = t2.getRenderTarget(), c2 = t2.getActiveCubeFace(), u2 = t2.getActiveMipmapLevel(), d2 = t2.state;
      d2.setBlending(0), d2.buffers.color.setClear(1, 1, 1, 1), d2.buffers.depth.setTest(true), d2.setScissorTest(false);
      const p2 = 3 !== y2 && 3 === this.type, m2 = 3 === y2 && 3 !== this.type;
      for (let l3 = 0, c3 = e3.length; l3 < c3; l3++) {
        const c4 = e3[l3], u3 = c4.shadow;
        if (void 0 === u3) {
          console.warn("THREE.WebGLShadowMap:", c4, "has no shadow.");
          continue;
        }
        if (false === u3.autoUpdate && false === u3.needsUpdate) continue;
        r.copy(u3.mapSize);
        const f2 = u3.getFrameExtents();
        if (r.multiply(f2), s.copy(u3.mapSize), (r.x > h || r.y > h) && (r.x > h && (s.x = Math.floor(h / f2.x), r.x = s.x * f2.x, u3.mapSize.x = s.x), r.y > h && (s.y = Math.floor(h / f2.y), r.y = s.y * f2.y, u3.mapSize.y = s.y)), null === u3.map || true === p2 || true === m2) {
          const t3 = 3 !== this.type ? { minFilter: gt, magFilter: gt } : {};
          null !== u3.map && u3.map.dispose(), u3.map = new bi(r.x, r.y, t3), u3.map.texture.name = c4.name + ".shadowMap", u3.camera.updateProjectionMatrix();
        }
        t2.setRenderTarget(u3.map), t2.clear();
        const g3 = u3.getViewportCount();
        for (let t3 = 0; t3 < g3; t3++) {
          const e4 = u3.getViewport(t3);
          a.set(s.x * e4.x, s.y * e4.y, s.x * e4.z, s.y * e4.w), d2.viewport(a), u3.updateMatrices(c4, t3), i = u3.getFrustum(), b(n3, o2, u3.camera, c4, this.type);
        }
        true !== u3.isPointLightShadow && 3 === this.type && M3(u3, o2), u3.needsUpdate = false;
      }
      y2 = this.type, x.needsUpdate = false, t2.setRenderTarget(l2, c2, u2);
    };
  }
  var zl = { [k]: 1, [H]: 6, [W]: 7, [G]: 5, [V]: 0, [j]: 2, [q]: 4, [X]: 3 };
  function kl(t2, e2) {
    const n2 = new function() {
      let e3 = false;
      const n3 = new Mi();
      let i2 = null;
      const r2 = new Mi(0, 0, 0, 0);
      return { setMask: function(n4) {
        i2 === n4 || e3 || (t2.colorMask(n4, n4, n4, n4), i2 = n4);
      }, setLocked: function(t3) {
        e3 = t3;
      }, setClear: function(e4, i3, s2, a2, o2) {
        true === o2 && (e4 *= a2, i3 *= a2, s2 *= a2), n3.set(e4, i3, s2, a2), false === r2.equals(n3) && (t2.clearColor(e4, i3, s2, a2), r2.copy(n3));
      }, reset: function() {
        e3 = false, i2 = null, r2.set(-1, 0, 0, 0);
      } };
    }(), i = new function() {
      let n3 = false, i2 = false, r2 = null, s2 = null, a2 = null;
      return { setReversed: function(t3) {
        if (i2 !== t3) {
          const t4 = e2.get("EXT_clip_control");
          i2 ? t4.clipControlEXT(t4.LOWER_LEFT_EXT, t4.ZERO_TO_ONE_EXT) : t4.clipControlEXT(t4.LOWER_LEFT_EXT, t4.NEGATIVE_ONE_TO_ONE_EXT);
          const n4 = a2;
          a2 = null, this.setClear(n4);
        }
        i2 = t3;
      }, getReversed: function() {
        return i2;
      }, setTest: function(e3) {
        e3 ? rt(t2.DEPTH_TEST) : st(t2.DEPTH_TEST);
      }, setMask: function(e3) {
        r2 === e3 || n3 || (t2.depthMask(e3), r2 = e3);
      }, setFunc: function(e3) {
        if (i2 && (e3 = zl[e3]), s2 !== e3) {
          switch (e3) {
            case 0:
              t2.depthFunc(t2.NEVER);
              break;
            case 1:
              t2.depthFunc(t2.ALWAYS);
              break;
            case 2:
              t2.depthFunc(t2.LESS);
              break;
            case 3:
            default:
              t2.depthFunc(t2.LEQUAL);
              break;
            case 4:
              t2.depthFunc(t2.EQUAL);
              break;
            case 5:
              t2.depthFunc(t2.GEQUAL);
              break;
            case 6:
              t2.depthFunc(t2.GREATER);
              break;
            case 7:
              t2.depthFunc(t2.NOTEQUAL);
          }
          s2 = e3;
        }
      }, setLocked: function(t3) {
        n3 = t3;
      }, setClear: function(e3) {
        a2 !== e3 && (i2 && (e3 = 1 - e3), t2.clearDepth(e3), a2 = e3);
      }, reset: function() {
        n3 = false, r2 = null, s2 = null, a2 = null, i2 = false;
      } };
    }(), r = new function() {
      let e3 = false, n3 = null, i2 = null, r2 = null, s2 = null, a2 = null, o2 = null, l2 = null, c2 = null;
      return { setTest: function(n4) {
        e3 || (n4 ? rt(t2.STENCIL_TEST) : st(t2.STENCIL_TEST));
      }, setMask: function(i3) {
        n3 === i3 || e3 || (t2.stencilMask(i3), n3 = i3);
      }, setFunc: function(e4, n4, a3) {
        i2 === e4 && r2 === n4 && s2 === a3 || (t2.stencilFunc(e4, n4, a3), i2 = e4, r2 = n4, s2 = a3);
      }, setOp: function(e4, n4, i3) {
        a2 === e4 && o2 === n4 && l2 === i3 || (t2.stencilOp(e4, n4, i3), a2 = e4, o2 = n4, l2 = i3);
      }, setLocked: function(t3) {
        e3 = t3;
      }, setClear: function(e4) {
        c2 !== e4 && (t2.clearStencil(e4), c2 = e4);
      }, reset: function() {
        e3 = false, n3 = null, i2 = null, r2 = null, s2 = null, a2 = null, o2 = null, l2 = null, c2 = null;
      } };
    }(), s = /* @__PURE__ */ new WeakMap(), a = /* @__PURE__ */ new WeakMap();
    let o = {}, l = {}, c = /* @__PURE__ */ new WeakMap(), h = [], u2 = null, d2 = false, p2 = null, m = null, f = null, g2 = null, v = null, _ = null, x = null, b = new Kr(0, 0, 0), T = 0, k2 = false, V2 = null, H2 = null, G2 = null, W2 = null, X2 = null;
    const j2 = t2.getParameter(t2.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
    let q2 = false, Y = 0;
    const Z = t2.getParameter(t2.VERSION);
    -1 !== Z.indexOf("WebGL") ? (Y = parseFloat(/^WebGL (\d)/.exec(Z)[1]), q2 = Y >= 1) : -1 !== Z.indexOf("OpenGL ES") && (Y = parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]), q2 = Y >= 2);
    let J = null, K = {};
    const $2 = t2.getParameter(t2.SCISSOR_BOX), Q = t2.getParameter(t2.VIEWPORT), tt = new Mi().fromArray($2), et = new Mi().fromArray(Q);
    function nt(e3, n3, i2, r2) {
      const s2 = new Uint8Array(4), a2 = t2.createTexture();
      t2.bindTexture(e3, a2), t2.texParameteri(e3, t2.TEXTURE_MIN_FILTER, t2.NEAREST), t2.texParameteri(e3, t2.TEXTURE_MAG_FILTER, t2.NEAREST);
      for (let a3 = 0; a3 < i2; a3++) e3 === t2.TEXTURE_3D || e3 === t2.TEXTURE_2D_ARRAY ? t2.texImage3D(n3, 0, t2.RGBA, 1, 1, r2, 0, t2.RGBA, t2.UNSIGNED_BYTE, s2) : t2.texImage2D(n3 + a3, 0, t2.RGBA, 1, 1, 0, t2.RGBA, t2.UNSIGNED_BYTE, s2);
      return a2;
    }
    const it = {};
    function rt(e3) {
      true !== o[e3] && (t2.enable(e3), o[e3] = true);
    }
    function st(e3) {
      false !== o[e3] && (t2.disable(e3), o[e3] = false);
    }
    it[t2.TEXTURE_2D] = nt(t2.TEXTURE_2D, t2.TEXTURE_2D, 1), it[t2.TEXTURE_CUBE_MAP] = nt(t2.TEXTURE_CUBE_MAP, t2.TEXTURE_CUBE_MAP_POSITIVE_X, 6), it[t2.TEXTURE_2D_ARRAY] = nt(t2.TEXTURE_2D_ARRAY, t2.TEXTURE_2D_ARRAY, 1, 1), it[t2.TEXTURE_3D] = nt(t2.TEXTURE_3D, t2.TEXTURE_3D, 1, 1), n2.setClear(0, 0, 0, 1), i.setClear(1), r.setClear(0), rt(t2.DEPTH_TEST), i.setFunc(3), ct2(false), ht2(1), rt(t2.CULL_FACE), lt2(0);
    const at = { [y]: t2.FUNC_ADD, [M]: t2.FUNC_SUBTRACT, [S]: t2.FUNC_REVERSE_SUBTRACT };
    at[103] = t2.MIN, at[104] = t2.MAX;
    const ot2 = { [w]: t2.ZERO, [E]: t2.ONE, [A]: t2.SRC_COLOR, [C]: t2.SRC_ALPHA, [N]: t2.SRC_ALPHA_SATURATE, [U]: t2.DST_COLOR, [P]: t2.DST_ALPHA, [R]: t2.ONE_MINUS_SRC_COLOR, [I]: t2.ONE_MINUS_SRC_ALPHA, [D]: t2.ONE_MINUS_DST_COLOR, [L]: t2.ONE_MINUS_DST_ALPHA, [O]: t2.CONSTANT_COLOR, [F]: t2.ONE_MINUS_CONSTANT_COLOR, [B]: t2.CONSTANT_ALPHA, [z]: t2.ONE_MINUS_CONSTANT_ALPHA };
    function lt2(e3, n3, i2, r2, s2, a2, o2, l2, c2, h2) {
      if (0 !== e3) {
        if (false === d2 && (rt(t2.BLEND), d2 = true), 5 === e3) s2 = s2 || n3, a2 = a2 || i2, o2 = o2 || r2, n3 === m && s2 === v || (t2.blendEquationSeparate(at[n3], at[s2]), m = n3, v = s2), i2 === f && r2 === g2 && a2 === _ && o2 === x || (t2.blendFuncSeparate(ot2[i2], ot2[r2], ot2[a2], ot2[o2]), f = i2, g2 = r2, _ = a2, x = o2), false !== l2.equals(b) && c2 === T || (t2.blendColor(l2.r, l2.g, l2.b, c2), b.copy(l2), T = c2), p2 = e3, k2 = false;
        else if (e3 !== p2 || h2 !== k2) {
          if (m === y && v === y || (t2.blendEquation(t2.FUNC_ADD), m = y, v = y), h2) switch (e3) {
            case 1:
              t2.blendFuncSeparate(t2.ONE, t2.ONE_MINUS_SRC_ALPHA, t2.ONE, t2.ONE_MINUS_SRC_ALPHA);
              break;
            case 2:
              t2.blendFunc(t2.ONE, t2.ONE);
              break;
            case 3:
              t2.blendFuncSeparate(t2.ZERO, t2.ONE_MINUS_SRC_COLOR, t2.ZERO, t2.ONE);
              break;
            case 4:
              t2.blendFuncSeparate(t2.ZERO, t2.SRC_COLOR, t2.ZERO, t2.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", e3);
          }
          else switch (e3) {
            case 1:
              t2.blendFuncSeparate(t2.SRC_ALPHA, t2.ONE_MINUS_SRC_ALPHA, t2.ONE, t2.ONE_MINUS_SRC_ALPHA);
              break;
            case 2:
              t2.blendFunc(t2.SRC_ALPHA, t2.ONE);
              break;
            case 3:
              t2.blendFuncSeparate(t2.ZERO, t2.ONE_MINUS_SRC_COLOR, t2.ZERO, t2.ONE);
              break;
            case 4:
              t2.blendFunc(t2.ZERO, t2.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", e3);
          }
          f = null, g2 = null, _ = null, x = null, b.set(0, 0, 0), T = 0, p2 = e3, k2 = h2;
        }
      } else true === d2 && (st(t2.BLEND), d2 = false);
    }
    function ct2(e3) {
      V2 !== e3 && (e3 ? t2.frontFace(t2.CW) : t2.frontFace(t2.CCW), V2 = e3);
    }
    function ht2(e3) {
      0 !== e3 ? (rt(t2.CULL_FACE), e3 !== H2 && (1 === e3 ? t2.cullFace(t2.BACK) : 2 === e3 ? t2.cullFace(t2.FRONT) : t2.cullFace(t2.FRONT_AND_BACK))) : st(t2.CULL_FACE), H2 = e3;
    }
    function ut2(e3, n3, i2) {
      e3 ? (rt(t2.POLYGON_OFFSET_FILL), W2 === n3 && X2 === i2 || (t2.polygonOffset(n3, i2), W2 = n3, X2 = i2)) : st(t2.POLYGON_OFFSET_FILL);
    }
    return { buffers: { color: n2, depth: i, stencil: r }, enable: rt, disable: st, bindFramebuffer: function(e3, n3) {
      return l[e3] !== n3 && (t2.bindFramebuffer(e3, n3), l[e3] = n3, e3 === t2.DRAW_FRAMEBUFFER && (l[t2.FRAMEBUFFER] = n3), e3 === t2.FRAMEBUFFER && (l[t2.DRAW_FRAMEBUFFER] = n3), true);
    }, drawBuffers: function(e3, n3) {
      let i2 = h, r2 = false;
      if (e3) {
        i2 = c.get(n3), void 0 === i2 && (i2 = [], c.set(n3, i2));
        const s2 = e3.textures;
        if (i2.length !== s2.length || i2[0] !== t2.COLOR_ATTACHMENT0) {
          for (let e4 = 0, n4 = s2.length; e4 < n4; e4++) i2[e4] = t2.COLOR_ATTACHMENT0 + e4;
          i2.length = s2.length, r2 = true;
        }
      } else i2[0] !== t2.BACK && (i2[0] = t2.BACK, r2 = true);
      r2 && t2.drawBuffers(i2);
    }, useProgram: function(e3) {
      return u2 !== e3 && (t2.useProgram(e3), u2 = e3, true);
    }, setBlending: lt2, setMaterial: function(e3, s2) {
      2 === e3.side ? st(t2.CULL_FACE) : rt(t2.CULL_FACE);
      let a2 = 1 === e3.side;
      s2 && (a2 = !a2), ct2(a2), 1 === e3.blending && false === e3.transparent ? lt2(0) : lt2(e3.blending, e3.blendEquation, e3.blendSrc, e3.blendDst, e3.blendEquationAlpha, e3.blendSrcAlpha, e3.blendDstAlpha, e3.blendColor, e3.blendAlpha, e3.premultipliedAlpha), i.setFunc(e3.depthFunc), i.setTest(e3.depthTest), i.setMask(e3.depthWrite), n2.setMask(e3.colorWrite);
      const o2 = e3.stencilWrite;
      r.setTest(o2), o2 && (r.setMask(e3.stencilWriteMask), r.setFunc(e3.stencilFunc, e3.stencilRef, e3.stencilFuncMask), r.setOp(e3.stencilFail, e3.stencilZFail, e3.stencilZPass)), ut2(e3.polygonOffset, e3.polygonOffsetFactor, e3.polygonOffsetUnits), true === e3.alphaToCoverage ? rt(t2.SAMPLE_ALPHA_TO_COVERAGE) : st(t2.SAMPLE_ALPHA_TO_COVERAGE);
    }, setFlipSided: ct2, setCullFace: ht2, setLineWidth: function(e3) {
      e3 !== G2 && (q2 && t2.lineWidth(e3), G2 = e3);
    }, setPolygonOffset: ut2, setScissorTest: function(e3) {
      e3 ? rt(t2.SCISSOR_TEST) : st(t2.SCISSOR_TEST);
    }, activeTexture: function(e3) {
      void 0 === e3 && (e3 = t2.TEXTURE0 + j2 - 1), J !== e3 && (t2.activeTexture(e3), J = e3);
    }, bindTexture: function(e3, n3, i2) {
      void 0 === i2 && (i2 = null === J ? t2.TEXTURE0 + j2 - 1 : J);
      let r2 = K[i2];
      void 0 === r2 && (r2 = { type: void 0, texture: void 0 }, K[i2] = r2), r2.type === e3 && r2.texture === n3 || (J !== i2 && (t2.activeTexture(i2), J = i2), t2.bindTexture(e3, n3 || it[e3]), r2.type = e3, r2.texture = n3);
    }, unbindTexture: function() {
      const e3 = K[J];
      void 0 !== e3 && void 0 !== e3.type && (t2.bindTexture(e3.type, null), e3.type = void 0, e3.texture = void 0);
    }, compressedTexImage2D: function() {
      try {
        t2.compressedTexImage2D.apply(t2, arguments);
      } catch (t3) {
        console.error("THREE.WebGLState:", t3);
      }
    }, compressedTexImage3D: function() {
      try {
        t2.compressedTexImage3D.apply(t2, arguments);
      } catch (t3) {
        console.error("THREE.WebGLState:", t3);
      }
    }, texImage2D: function() {
      try {
        t2.texImage2D.apply(t2, arguments);
      } catch (t3) {
        console.error("THREE.WebGLState:", t3);
      }
    }, texImage3D: function() {
      try {
        t2.texImage3D.apply(t2, arguments);
      } catch (t3) {
        console.error("THREE.WebGLState:", t3);
      }
    }, updateUBOMapping: function(e3, n3) {
      let i2 = a.get(n3);
      void 0 === i2 && (i2 = /* @__PURE__ */ new WeakMap(), a.set(n3, i2));
      let r2 = i2.get(e3);
      void 0 === r2 && (r2 = t2.getUniformBlockIndex(n3, e3.name), i2.set(e3, r2));
    }, uniformBlockBinding: function(e3, n3) {
      const i2 = a.get(n3).get(e3);
      s.get(n3) !== i2 && (t2.uniformBlockBinding(n3, i2, e3.__bindingPointIndex), s.set(n3, i2));
    }, texStorage2D: function() {
      try {
        t2.texStorage2D.apply(t2, arguments);
      } catch (t3) {
        console.error("THREE.WebGLState:", t3);
      }
    }, texStorage3D: function() {
      try {
        t2.texStorage3D.apply(t2, arguments);
      } catch (t3) {
        console.error("THREE.WebGLState:", t3);
      }
    }, texSubImage2D: function() {
      try {
        t2.texSubImage2D.apply(t2, arguments);
      } catch (t3) {
        console.error("THREE.WebGLState:", t3);
      }
    }, texSubImage3D: function() {
      try {
        t2.texSubImage3D.apply(t2, arguments);
      } catch (t3) {
        console.error("THREE.WebGLState:", t3);
      }
    }, compressedTexSubImage2D: function() {
      try {
        t2.compressedTexSubImage2D.apply(t2, arguments);
      } catch (t3) {
        console.error("THREE.WebGLState:", t3);
      }
    }, compressedTexSubImage3D: function() {
      try {
        t2.compressedTexSubImage3D.apply(t2, arguments);
      } catch (t3) {
        console.error("THREE.WebGLState:", t3);
      }
    }, scissor: function(e3) {
      false === tt.equals(e3) && (t2.scissor(e3.x, e3.y, e3.z, e3.w), tt.copy(e3));
    }, viewport: function(e3) {
      false === et.equals(e3) && (t2.viewport(e3.x, e3.y, e3.z, e3.w), et.copy(e3));
    }, reset: function() {
      t2.disable(t2.BLEND), t2.disable(t2.CULL_FACE), t2.disable(t2.DEPTH_TEST), t2.disable(t2.POLYGON_OFFSET_FILL), t2.disable(t2.SCISSOR_TEST), t2.disable(t2.STENCIL_TEST), t2.disable(t2.SAMPLE_ALPHA_TO_COVERAGE), t2.blendEquation(t2.FUNC_ADD), t2.blendFunc(t2.ONE, t2.ZERO), t2.blendFuncSeparate(t2.ONE, t2.ZERO, t2.ONE, t2.ZERO), t2.blendColor(0, 0, 0, 0), t2.colorMask(true, true, true, true), t2.clearColor(0, 0, 0, 0), t2.depthMask(true), t2.depthFunc(t2.LESS), i.setReversed(false), t2.clearDepth(1), t2.stencilMask(4294967295), t2.stencilFunc(t2.ALWAYS, 0, 4294967295), t2.stencilOp(t2.KEEP, t2.KEEP, t2.KEEP), t2.clearStencil(0), t2.cullFace(t2.BACK), t2.frontFace(t2.CCW), t2.polygonOffset(0, 0), t2.activeTexture(t2.TEXTURE0), t2.bindFramebuffer(t2.FRAMEBUFFER, null), t2.bindFramebuffer(t2.DRAW_FRAMEBUFFER, null), t2.bindFramebuffer(t2.READ_FRAMEBUFFER, null), t2.useProgram(null), t2.lineWidth(1), t2.scissor(0, 0, t2.canvas.width, t2.canvas.height), t2.viewport(0, 0, t2.canvas.width, t2.canvas.height), o = {}, J = null, K = {}, l = {}, c = /* @__PURE__ */ new WeakMap(), h = [], u2 = null, d2 = false, p2 = null, m = null, f = null, g2 = null, v = null, _ = null, x = null, b = new Kr(0, 0, 0), T = 0, k2 = false, V2 = null, H2 = null, G2 = null, W2 = null, X2 = null, tt.set(0, 0, t2.canvas.width, t2.canvas.height), et.set(0, 0, t2.canvas.width, t2.canvas.height), n2.reset(), i.reset(), r.reset();
    } };
  }
  function Vl(t2, e2, n2, i) {
    const r = (function(t3) {
      switch (t3) {
        case Et:
        case At:
          return { byteLength: 1, components: 1 };
        case Ct:
        case Rt:
        case Ut:
          return { byteLength: 2, components: 1 };
        case Dt:
        case Nt:
          return { byteLength: 2, components: 4 };
        case Pt:
        case It:
        case Lt:
          return { byteLength: 4, components: 1 };
        case Ft:
          return { byteLength: 4, components: 3 };
      }
      throw new Error(`Unknown texture type ${t3}.`);
    })(i);
    switch (n2) {
      case Bt:
      case Vt:
        return t2 * e2;
      case Ht:
        return t2 * e2 * 2;
      case Xt:
      case jt:
        return t2 * e2 / r.components * r.byteLength;
      case qt:
      case Yt:
        return t2 * e2 * 2 / r.components * r.byteLength;
      case zt:
        return t2 * e2 * 3 / r.components * r.byteLength;
      case kt:
      case Jt:
        return t2 * e2 * 4 / r.components * r.byteLength;
      case Kt:
      case $t:
        return Math.floor((t2 + 3) / 4) * Math.floor((e2 + 3) / 4) * 8;
      case Qt:
      case te:
        return Math.floor((t2 + 3) / 4) * Math.floor((e2 + 3) / 4) * 16;
      case ne:
      case re:
        return Math.max(t2, 16) * Math.max(e2, 8) / 4;
      case ee:
      case ie:
        return Math.max(t2, 8) * Math.max(e2, 8) / 2;
      case se:
      case ae:
        return Math.floor((t2 + 3) / 4) * Math.floor((e2 + 3) / 4) * 8;
      case oe:
      case le:
        return Math.floor((t2 + 3) / 4) * Math.floor((e2 + 3) / 4) * 16;
      case ce:
        return Math.floor((t2 + 4) / 5) * Math.floor((e2 + 3) / 4) * 16;
      case he:
        return Math.floor((t2 + 4) / 5) * Math.floor((e2 + 4) / 5) * 16;
      case ue:
        return Math.floor((t2 + 5) / 6) * Math.floor((e2 + 4) / 5) * 16;
      case de:
        return Math.floor((t2 + 5) / 6) * Math.floor((e2 + 5) / 6) * 16;
      case pe:
        return Math.floor((t2 + 7) / 8) * Math.floor((e2 + 4) / 5) * 16;
      case me:
        return Math.floor((t2 + 7) / 8) * Math.floor((e2 + 5) / 6) * 16;
      case fe:
        return Math.floor((t2 + 7) / 8) * Math.floor((e2 + 7) / 8) * 16;
      case ge:
        return Math.floor((t2 + 9) / 10) * Math.floor((e2 + 4) / 5) * 16;
      case ve:
        return Math.floor((t2 + 9) / 10) * Math.floor((e2 + 5) / 6) * 16;
      case _e:
        return Math.floor((t2 + 9) / 10) * Math.floor((e2 + 7) / 8) * 16;
      case xe:
        return Math.floor((t2 + 9) / 10) * Math.floor((e2 + 9) / 10) * 16;
      case ye:
        return Math.floor((t2 + 11) / 12) * Math.floor((e2 + 9) / 10) * 16;
      case Me:
        return Math.floor((t2 + 11) / 12) * Math.floor((e2 + 11) / 12) * 16;
      case Se:
      case be:
      case Te:
        return Math.ceil(t2 / 4) * Math.ceil(e2 / 4) * 16;
      case we:
      case Ee:
        return Math.ceil(t2 / 4) * Math.ceil(e2 / 4) * 8;
      case Ae:
      case Re:
        return Math.ceil(t2 / 4) * Math.ceil(e2 / 4) * 16;
    }
    throw new Error(`Unable to determine texture byte length for ${n2} format.`);
  }
  function Gl(t2, e2, n2, i, r, s, a) {
    const o = e2.has("WEBGL_multisampled_render_to_texture") ? e2.get("WEBGL_multisampled_render_to_texture") : null, l = "undefined" != typeof navigator && /OculusBrowser/g.test(navigator.userAgent), c = new Jn(), h = /* @__PURE__ */ new WeakMap();
    let u2;
    const d2 = /* @__PURE__ */ new WeakMap();
    let p2 = false;
    try {
      p2 = "undefined" != typeof OffscreenCanvas && null !== new OffscreenCanvas(1, 1).getContext("2d");
    } catch (t3) {
    }
    function m(t3, e3) {
      return p2 ? new OffscreenCanvas(t3, e3) : ni("canvas");
    }
    function f(t3, e3, n3) {
      let i2 = 1;
      const r2 = V2(t3);
      if ((r2.width > n3 || r2.height > n3) && (i2 = n3 / Math.max(r2.width, r2.height)), i2 < 1) {
        if ("undefined" != typeof HTMLImageElement && t3 instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && t3 instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && t3 instanceof ImageBitmap || "undefined" != typeof VideoFrame && t3 instanceof VideoFrame) {
          const n4 = Math.floor(i2 * r2.width), s2 = Math.floor(i2 * r2.height);
          void 0 === u2 && (u2 = m(n4, s2));
          const a2 = e3 ? m(n4, s2) : u2;
          a2.width = n4, a2.height = s2;
          return a2.getContext("2d").drawImage(t3, 0, 0, n4, s2), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + r2.width + "x" + r2.height + ") to (" + n4 + "x" + s2 + ")."), a2;
        }
        return "data" in t3 && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + r2.width + "x" + r2.height + ")."), t3;
      }
      return t3;
    }
    function g2(t3) {
      return t3.generateMipmaps;
    }
    function v(e3) {
      t2.generateMipmap(e3);
    }
    function _(e3) {
      return e3.isWebGLCubeRenderTarget ? t2.TEXTURE_CUBE_MAP : e3.isWebGL3DRenderTarget ? t2.TEXTURE_3D : e3.isWebGLArrayRenderTarget || e3.isCompressedArrayTexture ? t2.TEXTURE_2D_ARRAY : t2.TEXTURE_2D;
    }
    function x(n3, i2, r2, s2, a2 = false) {
      if (null !== n3) {
        if (void 0 !== t2[n3]) return t2[n3];
        console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + n3 + "'");
      }
      let o2 = i2;
      if (i2 === t2.RED && (r2 === t2.FLOAT && (o2 = t2.R32F), r2 === t2.HALF_FLOAT && (o2 = t2.R16F), r2 === t2.UNSIGNED_BYTE && (o2 = t2.R8)), i2 === t2.RED_INTEGER && (r2 === t2.UNSIGNED_BYTE && (o2 = t2.R8UI), r2 === t2.UNSIGNED_SHORT && (o2 = t2.R16UI), r2 === t2.UNSIGNED_INT && (o2 = t2.R32UI), r2 === t2.BYTE && (o2 = t2.R8I), r2 === t2.SHORT && (o2 = t2.R16I), r2 === t2.INT && (o2 = t2.R32I)), i2 === t2.RG && (r2 === t2.FLOAT && (o2 = t2.RG32F), r2 === t2.HALF_FLOAT && (o2 = t2.RG16F), r2 === t2.UNSIGNED_BYTE && (o2 = t2.RG8)), i2 === t2.RG_INTEGER && (r2 === t2.UNSIGNED_BYTE && (o2 = t2.RG8UI), r2 === t2.UNSIGNED_SHORT && (o2 = t2.RG16UI), r2 === t2.UNSIGNED_INT && (o2 = t2.RG32UI), r2 === t2.BYTE && (o2 = t2.RG8I), r2 === t2.SHORT && (o2 = t2.RG16I), r2 === t2.INT && (o2 = t2.RG32I)), i2 === t2.RGB_INTEGER && (r2 === t2.UNSIGNED_BYTE && (o2 = t2.RGB8UI), r2 === t2.UNSIGNED_SHORT && (o2 = t2.RGB16UI), r2 === t2.UNSIGNED_INT && (o2 = t2.RGB32UI), r2 === t2.BYTE && (o2 = t2.RGB8I), r2 === t2.SHORT && (o2 = t2.RGB16I), r2 === t2.INT && (o2 = t2.RGB32I)), i2 === t2.RGBA_INTEGER && (r2 === t2.UNSIGNED_BYTE && (o2 = t2.RGBA8UI), r2 === t2.UNSIGNED_SHORT && (o2 = t2.RGBA16UI), r2 === t2.UNSIGNED_INT && (o2 = t2.RGBA32UI), r2 === t2.BYTE && (o2 = t2.RGBA8I), r2 === t2.SHORT && (o2 = t2.RGBA16I), r2 === t2.INT && (o2 = t2.RGBA32I)), i2 === t2.RGB && r2 === t2.UNSIGNED_INT_5_9_9_9_REV && (o2 = t2.RGB9_E5), i2 === t2.RGBA) {
        const e3 = a2 ? $e : ai.getTransfer(s2);
        r2 === t2.FLOAT && (o2 = t2.RGBA32F), r2 === t2.HALF_FLOAT && (o2 = t2.RGBA16F), r2 === t2.UNSIGNED_BYTE && (o2 = e3 === Qe ? t2.SRGB8_ALPHA8 : t2.RGBA8), r2 === t2.UNSIGNED_SHORT_4_4_4_4 && (o2 = t2.RGBA4), r2 === t2.UNSIGNED_SHORT_5_5_5_1 && (o2 = t2.RGB5_A1);
      }
      return o2 !== t2.R16F && o2 !== t2.R32F && o2 !== t2.RG16F && o2 !== t2.RG32F && o2 !== t2.RGBA16F && o2 !== t2.RGBA32F || e2.get("EXT_color_buffer_float"), o2;
    }
    function y2(e3, n3) {
      let i2;
      return e3 ? null === n3 || n3 === Pt || n3 === Ot ? i2 = t2.DEPTH24_STENCIL8 : n3 === Lt ? i2 = t2.DEPTH32F_STENCIL8 : n3 === Ct && (i2 = t2.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : null === n3 || n3 === Pt || n3 === Ot ? i2 = t2.DEPTH_COMPONENT24 : n3 === Lt ? i2 = t2.DEPTH_COMPONENT32F : n3 === Ct && (i2 = t2.DEPTH_COMPONENT16), i2;
    }
    function M3(t3, e3) {
      return true === g2(t3) || t3.isFramebufferTexture && t3.minFilter !== gt && t3.minFilter !== Mt ? Math.log2(Math.max(e3.width, e3.height)) + 1 : void 0 !== t3.mipmaps && t3.mipmaps.length > 0 ? t3.mipmaps.length : t3.isCompressedTexture && Array.isArray(t3.image) ? e3.mipmaps.length : 1;
    }
    function S3(t3) {
      const e3 = t3.target;
      e3.removeEventListener("dispose", S3), (function(t4) {
        const e4 = i.get(t4);
        if (void 0 === e4.__webglInit) return;
        const n3 = t4.source, r2 = d2.get(n3);
        if (r2) {
          const i2 = r2[e4.__cacheKey];
          i2.usedTimes--, 0 === i2.usedTimes && T(t4), 0 === Object.keys(r2).length && d2.delete(n3);
        }
        i.remove(t4);
      })(e3), e3.isVideoTexture && h.delete(e3);
    }
    function b(e3) {
      const n3 = e3.target;
      n3.removeEventListener("dispose", b), (function(e4) {
        const n4 = i.get(e4);
        e4.depthTexture && (e4.depthTexture.dispose(), i.remove(e4.depthTexture));
        if (e4.isWebGLCubeRenderTarget) for (let e5 = 0; e5 < 6; e5++) {
          if (Array.isArray(n4.__webglFramebuffer[e5])) for (let i2 = 0; i2 < n4.__webglFramebuffer[e5].length; i2++) t2.deleteFramebuffer(n4.__webglFramebuffer[e5][i2]);
          else t2.deleteFramebuffer(n4.__webglFramebuffer[e5]);
          n4.__webglDepthbuffer && t2.deleteRenderbuffer(n4.__webglDepthbuffer[e5]);
        }
        else {
          if (Array.isArray(n4.__webglFramebuffer)) for (let e5 = 0; e5 < n4.__webglFramebuffer.length; e5++) t2.deleteFramebuffer(n4.__webglFramebuffer[e5]);
          else t2.deleteFramebuffer(n4.__webglFramebuffer);
          if (n4.__webglDepthbuffer && t2.deleteRenderbuffer(n4.__webglDepthbuffer), n4.__webglMultisampledFramebuffer && t2.deleteFramebuffer(n4.__webglMultisampledFramebuffer), n4.__webglColorRenderbuffer) for (let e5 = 0; e5 < n4.__webglColorRenderbuffer.length; e5++) n4.__webglColorRenderbuffer[e5] && t2.deleteRenderbuffer(n4.__webglColorRenderbuffer[e5]);
          n4.__webglDepthRenderbuffer && t2.deleteRenderbuffer(n4.__webglDepthRenderbuffer);
        }
        const r2 = e4.textures;
        for (let e5 = 0, n5 = r2.length; e5 < n5; e5++) {
          const n6 = i.get(r2[e5]);
          n6.__webglTexture && (t2.deleteTexture(n6.__webglTexture), a.memory.textures--), i.remove(r2[e5]);
        }
        i.remove(e4);
      })(n3);
    }
    function T(e3) {
      const n3 = i.get(e3);
      t2.deleteTexture(n3.__webglTexture);
      const r2 = e3.source;
      delete d2.get(r2)[n3.__cacheKey], a.memory.textures--;
    }
    let w2 = 0;
    function E2(e3, r2) {
      const s2 = i.get(e3);
      if (e3.isVideoTexture && (function(t3) {
        const e4 = a.render.frame;
        h.get(t3) !== e4 && (h.set(t3, e4), t3.update());
      })(e3), false === e3.isRenderTargetTexture && e3.version > 0 && s2.__version !== e3.version) {
        const t3 = e3.image;
        if (null === t3) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
        else {
          if (false !== t3.complete) return void L2(s2, e3, r2);
          console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
        }
      }
      n2.bindTexture(t2.TEXTURE_2D, s2.__webglTexture, t2.TEXTURE0 + r2);
    }
    const A2 = { [pt]: t2.REPEAT, [mt]: t2.CLAMP_TO_EDGE, [ft]: t2.MIRRORED_REPEAT }, R2 = { [gt]: t2.NEAREST, [vt]: t2.NEAREST_MIPMAP_NEAREST, [xt]: t2.NEAREST_MIPMAP_LINEAR, [Mt]: t2.LINEAR, [St]: t2.LINEAR_MIPMAP_NEAREST, [Tt]: t2.LINEAR_MIPMAP_LINEAR }, C3 = { [vn]: t2.NEVER, [Tn]: t2.ALWAYS, [_n]: t2.LESS, [yn]: t2.LEQUAL, [xn]: t2.EQUAL, [bn]: t2.GEQUAL, [Mn]: t2.GREATER, [Sn]: t2.NOTEQUAL };
    function I2(n3, s2) {
      if (s2.type !== Lt || false !== e2.has("OES_texture_float_linear") || s2.magFilter !== Mt && s2.magFilter !== St && s2.magFilter !== xt && s2.magFilter !== Tt && s2.minFilter !== Mt && s2.minFilter !== St && s2.minFilter !== xt && s2.minFilter !== Tt || console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), t2.texParameteri(n3, t2.TEXTURE_WRAP_S, A2[s2.wrapS]), t2.texParameteri(n3, t2.TEXTURE_WRAP_T, A2[s2.wrapT]), n3 !== t2.TEXTURE_3D && n3 !== t2.TEXTURE_2D_ARRAY || t2.texParameteri(n3, t2.TEXTURE_WRAP_R, A2[s2.wrapR]), t2.texParameteri(n3, t2.TEXTURE_MAG_FILTER, R2[s2.magFilter]), t2.texParameteri(n3, t2.TEXTURE_MIN_FILTER, R2[s2.minFilter]), s2.compareFunction && (t2.texParameteri(n3, t2.TEXTURE_COMPARE_MODE, t2.COMPARE_REF_TO_TEXTURE), t2.texParameteri(n3, t2.TEXTURE_COMPARE_FUNC, C3[s2.compareFunction])), true === e2.has("EXT_texture_filter_anisotropic")) {
        if (s2.magFilter === gt) return;
        if (s2.minFilter !== xt && s2.minFilter !== Tt) return;
        if (s2.type === Lt && false === e2.has("OES_texture_float_linear")) return;
        if (s2.anisotropy > 1 || i.get(s2).__currentAnisotropy) {
          const a2 = e2.get("EXT_texture_filter_anisotropic");
          t2.texParameterf(n3, a2.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(s2.anisotropy, r.getMaxAnisotropy())), i.get(s2).__currentAnisotropy = s2.anisotropy;
        }
      }
    }
    function P2(e3, n3) {
      let i2 = false;
      void 0 === e3.__webglInit && (e3.__webglInit = true, n3.addEventListener("dispose", S3));
      const r2 = n3.source;
      let s2 = d2.get(r2);
      void 0 === s2 && (s2 = {}, d2.set(r2, s2));
      const o2 = (function(t3) {
        const e4 = [];
        return e4.push(t3.wrapS), e4.push(t3.wrapT), e4.push(t3.wrapR || 0), e4.push(t3.magFilter), e4.push(t3.minFilter), e4.push(t3.anisotropy), e4.push(t3.internalFormat), e4.push(t3.format), e4.push(t3.type), e4.push(t3.generateMipmaps), e4.push(t3.premultiplyAlpha), e4.push(t3.flipY), e4.push(t3.unpackAlignment), e4.push(t3.colorSpace), e4.join();
      })(n3);
      if (o2 !== e3.__cacheKey) {
        void 0 === s2[o2] && (s2[o2] = { texture: t2.createTexture(), usedTimes: 0 }, a.memory.textures++, i2 = true), s2[o2].usedTimes++;
        const r3 = s2[e3.__cacheKey];
        void 0 !== r3 && (s2[e3.__cacheKey].usedTimes--, 0 === r3.usedTimes && T(n3)), e3.__cacheKey = o2, e3.__webglTexture = s2[o2].texture;
      }
      return i2;
    }
    function L2(e3, a2, o2) {
      let l2 = t2.TEXTURE_2D;
      (a2.isDataArrayTexture || a2.isCompressedArrayTexture) && (l2 = t2.TEXTURE_2D_ARRAY), a2.isData3DTexture && (l2 = t2.TEXTURE_3D);
      const c2 = P2(e3, a2), h2 = a2.source;
      n2.bindTexture(l2, e3.__webglTexture, t2.TEXTURE0 + o2);
      const u3 = i.get(h2);
      if (h2.version !== u3.__version || true === c2) {
        n2.activeTexture(t2.TEXTURE0 + o2);
        const e4 = ai.getPrimaries(ai.workingColorSpace), i2 = a2.colorSpace === Ze ? null : ai.getPrimaries(a2.colorSpace), d3 = a2.colorSpace === Ze || e4 === i2 ? t2.NONE : t2.BROWSER_DEFAULT_WEBGL;
        t2.pixelStorei(t2.UNPACK_FLIP_Y_WEBGL, a2.flipY), t2.pixelStorei(t2.UNPACK_PREMULTIPLY_ALPHA_WEBGL, a2.premultiplyAlpha), t2.pixelStorei(t2.UNPACK_ALIGNMENT, a2.unpackAlignment), t2.pixelStorei(t2.UNPACK_COLORSPACE_CONVERSION_WEBGL, d3);
        let p3 = f(a2.image, false, r.maxTextureSize);
        p3 = k2(a2, p3);
        const m2 = s.convert(a2.format, a2.colorSpace), _2 = s.convert(a2.type);
        let S4, b2 = x(a2.internalFormat, m2, _2, a2.colorSpace, a2.isVideoTexture);
        I2(l2, a2);
        const T2 = a2.mipmaps, w3 = true !== a2.isVideoTexture, E3 = void 0 === u3.__version || true === c2, A3 = h2.dataReady, R3 = M3(a2, p3);
        if (a2.isDepthTexture) b2 = y2(a2.format === Wt, a2.type), E3 && (w3 ? n2.texStorage2D(t2.TEXTURE_2D, 1, b2, p3.width, p3.height) : n2.texImage2D(t2.TEXTURE_2D, 0, b2, p3.width, p3.height, 0, m2, _2, null));
        else if (a2.isDataTexture) if (T2.length > 0) {
          w3 && E3 && n2.texStorage2D(t2.TEXTURE_2D, R3, b2, T2[0].width, T2[0].height);
          for (let e5 = 0, i3 = T2.length; e5 < i3; e5++) S4 = T2[e5], w3 ? A3 && n2.texSubImage2D(t2.TEXTURE_2D, e5, 0, 0, S4.width, S4.height, m2, _2, S4.data) : n2.texImage2D(t2.TEXTURE_2D, e5, b2, S4.width, S4.height, 0, m2, _2, S4.data);
          a2.generateMipmaps = false;
        } else w3 ? (E3 && n2.texStorage2D(t2.TEXTURE_2D, R3, b2, p3.width, p3.height), A3 && n2.texSubImage2D(t2.TEXTURE_2D, 0, 0, 0, p3.width, p3.height, m2, _2, p3.data)) : n2.texImage2D(t2.TEXTURE_2D, 0, b2, p3.width, p3.height, 0, m2, _2, p3.data);
        else if (a2.isCompressedTexture) if (a2.isCompressedArrayTexture) {
          w3 && E3 && n2.texStorage3D(t2.TEXTURE_2D_ARRAY, R3, b2, T2[0].width, T2[0].height, p3.depth);
          for (let e5 = 0, i3 = T2.length; e5 < i3; e5++) if (S4 = T2[e5], a2.format !== kt) if (null !== m2) if (w3) {
            if (A3) if (a2.layerUpdates.size > 0) {
              const i4 = Vl(S4.width, S4.height, a2.format, a2.type);
              for (const r2 of a2.layerUpdates) {
                const s2 = S4.data.subarray(r2 * i4 / S4.data.BYTES_PER_ELEMENT, (r2 + 1) * i4 / S4.data.BYTES_PER_ELEMENT);
                n2.compressedTexSubImage3D(t2.TEXTURE_2D_ARRAY, e5, 0, 0, r2, S4.width, S4.height, 1, m2, s2);
              }
              a2.clearLayerUpdates();
            } else n2.compressedTexSubImage3D(t2.TEXTURE_2D_ARRAY, e5, 0, 0, 0, S4.width, S4.height, p3.depth, m2, S4.data);
          } else n2.compressedTexImage3D(t2.TEXTURE_2D_ARRAY, e5, b2, S4.width, S4.height, p3.depth, 0, S4.data, 0, 0);
          else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
          else w3 ? A3 && n2.texSubImage3D(t2.TEXTURE_2D_ARRAY, e5, 0, 0, 0, S4.width, S4.height, p3.depth, m2, _2, S4.data) : n2.texImage3D(t2.TEXTURE_2D_ARRAY, e5, b2, S4.width, S4.height, p3.depth, 0, m2, _2, S4.data);
        } else {
          w3 && E3 && n2.texStorage2D(t2.TEXTURE_2D, R3, b2, T2[0].width, T2[0].height);
          for (let e5 = 0, i3 = T2.length; e5 < i3; e5++) S4 = T2[e5], a2.format !== kt ? null !== m2 ? w3 ? A3 && n2.compressedTexSubImage2D(t2.TEXTURE_2D, e5, 0, 0, S4.width, S4.height, m2, S4.data) : n2.compressedTexImage2D(t2.TEXTURE_2D, e5, b2, S4.width, S4.height, 0, S4.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : w3 ? A3 && n2.texSubImage2D(t2.TEXTURE_2D, e5, 0, 0, S4.width, S4.height, m2, _2, S4.data) : n2.texImage2D(t2.TEXTURE_2D, e5, b2, S4.width, S4.height, 0, m2, _2, S4.data);
        }
        else if (a2.isDataArrayTexture) if (w3) {
          if (E3 && n2.texStorage3D(t2.TEXTURE_2D_ARRAY, R3, b2, p3.width, p3.height, p3.depth), A3) if (a2.layerUpdates.size > 0) {
            const e5 = Vl(p3.width, p3.height, a2.format, a2.type);
            for (const i3 of a2.layerUpdates) {
              const r2 = p3.data.subarray(i3 * e5 / p3.data.BYTES_PER_ELEMENT, (i3 + 1) * e5 / p3.data.BYTES_PER_ELEMENT);
              n2.texSubImage3D(t2.TEXTURE_2D_ARRAY, 0, 0, 0, i3, p3.width, p3.height, 1, m2, _2, r2);
            }
            a2.clearLayerUpdates();
          } else n2.texSubImage3D(t2.TEXTURE_2D_ARRAY, 0, 0, 0, 0, p3.width, p3.height, p3.depth, m2, _2, p3.data);
        } else n2.texImage3D(t2.TEXTURE_2D_ARRAY, 0, b2, p3.width, p3.height, p3.depth, 0, m2, _2, p3.data);
        else if (a2.isData3DTexture) w3 ? (E3 && n2.texStorage3D(t2.TEXTURE_3D, R3, b2, p3.width, p3.height, p3.depth), A3 && n2.texSubImage3D(t2.TEXTURE_3D, 0, 0, 0, 0, p3.width, p3.height, p3.depth, m2, _2, p3.data)) : n2.texImage3D(t2.TEXTURE_3D, 0, b2, p3.width, p3.height, p3.depth, 0, m2, _2, p3.data);
        else if (a2.isFramebufferTexture) {
          if (E3) if (w3) n2.texStorage2D(t2.TEXTURE_2D, R3, b2, p3.width, p3.height);
          else {
            let e5 = p3.width, i3 = p3.height;
            for (let r2 = 0; r2 < R3; r2++) n2.texImage2D(t2.TEXTURE_2D, r2, b2, e5, i3, 0, m2, _2, null), e5 >>= 1, i3 >>= 1;
          }
        } else if (T2.length > 0) {
          if (w3 && E3) {
            const e5 = V2(T2[0]);
            n2.texStorage2D(t2.TEXTURE_2D, R3, b2, e5.width, e5.height);
          }
          for (let e5 = 0, i3 = T2.length; e5 < i3; e5++) S4 = T2[e5], w3 ? A3 && n2.texSubImage2D(t2.TEXTURE_2D, e5, 0, 0, m2, _2, S4) : n2.texImage2D(t2.TEXTURE_2D, e5, b2, m2, _2, S4);
          a2.generateMipmaps = false;
        } else if (w3) {
          if (E3) {
            const e5 = V2(p3);
            n2.texStorage2D(t2.TEXTURE_2D, R3, b2, e5.width, e5.height);
          }
          A3 && n2.texSubImage2D(t2.TEXTURE_2D, 0, 0, 0, m2, _2, p3);
        } else n2.texImage2D(t2.TEXTURE_2D, 0, b2, m2, _2, p3);
        g2(a2) && v(l2), u3.__version = h2.version, a2.onUpdate && a2.onUpdate(a2);
      }
      e3.__version = a2.version;
    }
    function U2(e3, r2, a2, l2, c2, h2) {
      const u3 = s.convert(a2.format, a2.colorSpace), d3 = s.convert(a2.type), p3 = x(a2.internalFormat, u3, d3, a2.colorSpace), m2 = i.get(r2), f2 = i.get(a2);
      if (f2.__renderTarget = r2, !m2.__hasExternalTextures) {
        const e4 = Math.max(1, r2.width >> h2), i2 = Math.max(1, r2.height >> h2);
        c2 === t2.TEXTURE_3D || c2 === t2.TEXTURE_2D_ARRAY ? n2.texImage3D(c2, h2, p3, e4, i2, r2.depth, 0, u3, d3, null) : n2.texImage2D(c2, h2, p3, e4, i2, 0, u3, d3, null);
      }
      n2.bindFramebuffer(t2.FRAMEBUFFER, e3), z2(r2) ? o.framebufferTexture2DMultisampleEXT(t2.FRAMEBUFFER, l2, c2, f2.__webglTexture, 0, B3(r2)) : (c2 === t2.TEXTURE_2D || c2 >= t2.TEXTURE_CUBE_MAP_POSITIVE_X && c2 <= t2.TEXTURE_CUBE_MAP_NEGATIVE_Z) && t2.framebufferTexture2D(t2.FRAMEBUFFER, l2, c2, f2.__webglTexture, h2), n2.bindFramebuffer(t2.FRAMEBUFFER, null);
    }
    function D2(e3, n3, i2) {
      if (t2.bindRenderbuffer(t2.RENDERBUFFER, e3), n3.depthBuffer) {
        const r2 = n3.depthTexture, s2 = r2 && r2.isDepthTexture ? r2.type : null, a2 = y2(n3.stencilBuffer, s2), l2 = n3.stencilBuffer ? t2.DEPTH_STENCIL_ATTACHMENT : t2.DEPTH_ATTACHMENT, c2 = B3(n3);
        z2(n3) ? o.renderbufferStorageMultisampleEXT(t2.RENDERBUFFER, c2, a2, n3.width, n3.height) : i2 ? t2.renderbufferStorageMultisample(t2.RENDERBUFFER, c2, a2, n3.width, n3.height) : t2.renderbufferStorage(t2.RENDERBUFFER, a2, n3.width, n3.height), t2.framebufferRenderbuffer(t2.FRAMEBUFFER, l2, t2.RENDERBUFFER, e3);
      } else {
        const e4 = n3.textures;
        for (let r2 = 0; r2 < e4.length; r2++) {
          const a2 = e4[r2], l2 = s.convert(a2.format, a2.colorSpace), c2 = s.convert(a2.type), h2 = x(a2.internalFormat, l2, c2, a2.colorSpace), u3 = B3(n3);
          i2 && false === z2(n3) ? t2.renderbufferStorageMultisample(t2.RENDERBUFFER, u3, h2, n3.width, n3.height) : z2(n3) ? o.renderbufferStorageMultisampleEXT(t2.RENDERBUFFER, u3, h2, n3.width, n3.height) : t2.renderbufferStorage(t2.RENDERBUFFER, h2, n3.width, n3.height);
        }
      }
      t2.bindRenderbuffer(t2.RENDERBUFFER, null);
    }
    function N2(e3) {
      const r2 = i.get(e3), s2 = true === e3.isWebGLCubeRenderTarget;
      if (r2.__boundDepthTexture !== e3.depthTexture) {
        const t3 = e3.depthTexture;
        if (r2.__depthDisposeCallback && r2.__depthDisposeCallback(), t3) {
          const e4 = () => {
            delete r2.__boundDepthTexture, delete r2.__depthDisposeCallback, t3.removeEventListener("dispose", e4);
          };
          t3.addEventListener("dispose", e4), r2.__depthDisposeCallback = e4;
        }
        r2.__boundDepthTexture = t3;
      }
      if (e3.depthTexture && !r2.__autoAllocateDepthBuffer) {
        if (s2) throw new Error("target.depthTexture not supported in Cube render targets");
        !(function(e4, r3) {
          if (r3 && r3.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
          if (n2.bindFramebuffer(t2.FRAMEBUFFER, e4), !r3.depthTexture || !r3.depthTexture.isDepthTexture) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
          const s3 = i.get(r3.depthTexture);
          s3.__renderTarget = r3, s3.__webglTexture && r3.depthTexture.image.width === r3.width && r3.depthTexture.image.height === r3.height || (r3.depthTexture.image.width = r3.width, r3.depthTexture.image.height = r3.height, r3.depthTexture.needsUpdate = true), E2(r3.depthTexture, 0);
          const a2 = s3.__webglTexture, l2 = B3(r3);
          if (r3.depthTexture.format === Gt) z2(r3) ? o.framebufferTexture2DMultisampleEXT(t2.FRAMEBUFFER, t2.DEPTH_ATTACHMENT, t2.TEXTURE_2D, a2, 0, l2) : t2.framebufferTexture2D(t2.FRAMEBUFFER, t2.DEPTH_ATTACHMENT, t2.TEXTURE_2D, a2, 0);
          else {
            if (r3.depthTexture.format !== Wt) throw new Error("Unknown depthTexture format");
            z2(r3) ? o.framebufferTexture2DMultisampleEXT(t2.FRAMEBUFFER, t2.DEPTH_STENCIL_ATTACHMENT, t2.TEXTURE_2D, a2, 0, l2) : t2.framebufferTexture2D(t2.FRAMEBUFFER, t2.DEPTH_STENCIL_ATTACHMENT, t2.TEXTURE_2D, a2, 0);
          }
        })(r2.__webglFramebuffer, e3);
      } else if (s2) {
        r2.__webglDepthbuffer = [];
        for (let i2 = 0; i2 < 6; i2++) if (n2.bindFramebuffer(t2.FRAMEBUFFER, r2.__webglFramebuffer[i2]), void 0 === r2.__webglDepthbuffer[i2]) r2.__webglDepthbuffer[i2] = t2.createRenderbuffer(), D2(r2.__webglDepthbuffer[i2], e3, false);
        else {
          const n3 = e3.stencilBuffer ? t2.DEPTH_STENCIL_ATTACHMENT : t2.DEPTH_ATTACHMENT, s3 = r2.__webglDepthbuffer[i2];
          t2.bindRenderbuffer(t2.RENDERBUFFER, s3), t2.framebufferRenderbuffer(t2.FRAMEBUFFER, n3, t2.RENDERBUFFER, s3);
        }
      } else if (n2.bindFramebuffer(t2.FRAMEBUFFER, r2.__webglFramebuffer), void 0 === r2.__webglDepthbuffer) r2.__webglDepthbuffer = t2.createRenderbuffer(), D2(r2.__webglDepthbuffer, e3, false);
      else {
        const n3 = e3.stencilBuffer ? t2.DEPTH_STENCIL_ATTACHMENT : t2.DEPTH_ATTACHMENT, i2 = r2.__webglDepthbuffer;
        t2.bindRenderbuffer(t2.RENDERBUFFER, i2), t2.framebufferRenderbuffer(t2.FRAMEBUFFER, n3, t2.RENDERBUFFER, i2);
      }
      n2.bindFramebuffer(t2.FRAMEBUFFER, null);
    }
    const O2 = [], F2 = [];
    function B3(t3) {
      return Math.min(r.maxSamples, t3.samples);
    }
    function z2(t3) {
      const n3 = i.get(t3);
      return t3.samples > 0 && true === e2.has("WEBGL_multisampled_render_to_texture") && false !== n3.__useRenderToTexture;
    }
    function k2(t3, e3) {
      const n3 = t3.colorSpace, i2 = t3.format, r2 = t3.type;
      return true === t3.isCompressedTexture || true === t3.isVideoTexture || n3 !== Ke && n3 !== Ze && (ai.getTransfer(n3) === Qe ? i2 === kt && r2 === Et || console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", n3)), e3;
    }
    function V2(t3) {
      return "undefined" != typeof HTMLImageElement && t3 instanceof HTMLImageElement ? (c.width = t3.naturalWidth || t3.width, c.height = t3.naturalHeight || t3.height) : "undefined" != typeof VideoFrame && t3 instanceof VideoFrame ? (c.width = t3.displayWidth, c.height = t3.displayHeight) : (c.width = t3.width, c.height = t3.height), c;
    }
    this.allocateTextureUnit = function() {
      const t3 = w2;
      return t3 >= r.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + t3 + " texture units while this GPU supports only " + r.maxTextures), w2 += 1, t3;
    }, this.resetTextureUnits = function() {
      w2 = 0;
    }, this.setTexture2D = E2, this.setTexture2DArray = function(e3, r2) {
      const s2 = i.get(e3);
      e3.version > 0 && s2.__version !== e3.version ? L2(s2, e3, r2) : n2.bindTexture(t2.TEXTURE_2D_ARRAY, s2.__webglTexture, t2.TEXTURE0 + r2);
    }, this.setTexture3D = function(e3, r2) {
      const s2 = i.get(e3);
      e3.version > 0 && s2.__version !== e3.version ? L2(s2, e3, r2) : n2.bindTexture(t2.TEXTURE_3D, s2.__webglTexture, t2.TEXTURE0 + r2);
    }, this.setTextureCube = function(e3, a2) {
      const o2 = i.get(e3);
      e3.version > 0 && o2.__version !== e3.version ? (function(e4, a3, o3) {
        if (6 !== a3.image.length) return;
        const l2 = P2(e4, a3), c2 = a3.source;
        n2.bindTexture(t2.TEXTURE_CUBE_MAP, e4.__webglTexture, t2.TEXTURE0 + o3);
        const h2 = i.get(c2);
        if (c2.version !== h2.__version || true === l2) {
          n2.activeTexture(t2.TEXTURE0 + o3);
          const e5 = ai.getPrimaries(ai.workingColorSpace), i2 = a3.colorSpace === Ze ? null : ai.getPrimaries(a3.colorSpace), u3 = a3.colorSpace === Ze || e5 === i2 ? t2.NONE : t2.BROWSER_DEFAULT_WEBGL;
          t2.pixelStorei(t2.UNPACK_FLIP_Y_WEBGL, a3.flipY), t2.pixelStorei(t2.UNPACK_PREMULTIPLY_ALPHA_WEBGL, a3.premultiplyAlpha), t2.pixelStorei(t2.UNPACK_ALIGNMENT, a3.unpackAlignment), t2.pixelStorei(t2.UNPACK_COLORSPACE_CONVERSION_WEBGL, u3);
          const d3 = a3.isCompressedTexture || a3.image[0].isCompressedTexture, p3 = a3.image[0] && a3.image[0].isDataTexture, m2 = [];
          for (let t3 = 0; t3 < 6; t3++) m2[t3] = d3 || p3 ? p3 ? a3.image[t3].image : a3.image[t3] : f(a3.image[t3], true, r.maxCubemapSize), m2[t3] = k2(a3, m2[t3]);
          const _2 = m2[0], y3 = s.convert(a3.format, a3.colorSpace), S4 = s.convert(a3.type), b2 = x(a3.internalFormat, y3, S4, a3.colorSpace), T2 = true !== a3.isVideoTexture, w3 = void 0 === h2.__version || true === l2, E3 = c2.dataReady;
          let A3, R3 = M3(a3, _2);
          if (I2(t2.TEXTURE_CUBE_MAP, a3), d3) {
            T2 && w3 && n2.texStorage2D(t2.TEXTURE_CUBE_MAP, R3, b2, _2.width, _2.height);
            for (let e6 = 0; e6 < 6; e6++) {
              A3 = m2[e6].mipmaps;
              for (let i3 = 0; i3 < A3.length; i3++) {
                const r2 = A3[i3];
                a3.format !== kt ? null !== y3 ? T2 ? E3 && n2.compressedTexSubImage2D(t2.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i3, 0, 0, r2.width, r2.height, y3, r2.data) : n2.compressedTexImage2D(t2.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i3, b2, r2.width, r2.height, 0, r2.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : T2 ? E3 && n2.texSubImage2D(t2.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i3, 0, 0, r2.width, r2.height, y3, S4, r2.data) : n2.texImage2D(t2.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i3, b2, r2.width, r2.height, 0, y3, S4, r2.data);
              }
            }
          } else {
            if (A3 = a3.mipmaps, T2 && w3) {
              A3.length > 0 && R3++;
              const e6 = V2(m2[0]);
              n2.texStorage2D(t2.TEXTURE_CUBE_MAP, R3, b2, e6.width, e6.height);
            }
            for (let e6 = 0; e6 < 6; e6++) if (p3) {
              T2 ? E3 && n2.texSubImage2D(t2.TEXTURE_CUBE_MAP_POSITIVE_X + e6, 0, 0, 0, m2[e6].width, m2[e6].height, y3, S4, m2[e6].data) : n2.texImage2D(t2.TEXTURE_CUBE_MAP_POSITIVE_X + e6, 0, b2, m2[e6].width, m2[e6].height, 0, y3, S4, m2[e6].data);
              for (let i3 = 0; i3 < A3.length; i3++) {
                const r2 = A3[i3].image[e6].image;
                T2 ? E3 && n2.texSubImage2D(t2.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i3 + 1, 0, 0, r2.width, r2.height, y3, S4, r2.data) : n2.texImage2D(t2.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i3 + 1, b2, r2.width, r2.height, 0, y3, S4, r2.data);
              }
            } else {
              T2 ? E3 && n2.texSubImage2D(t2.TEXTURE_CUBE_MAP_POSITIVE_X + e6, 0, 0, 0, y3, S4, m2[e6]) : n2.texImage2D(t2.TEXTURE_CUBE_MAP_POSITIVE_X + e6, 0, b2, y3, S4, m2[e6]);
              for (let i3 = 0; i3 < A3.length; i3++) {
                const r2 = A3[i3];
                T2 ? E3 && n2.texSubImage2D(t2.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i3 + 1, 0, 0, y3, S4, r2.image[e6]) : n2.texImage2D(t2.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i3 + 1, b2, y3, S4, r2.image[e6]);
              }
            }
          }
          g2(a3) && v(t2.TEXTURE_CUBE_MAP), h2.__version = c2.version, a3.onUpdate && a3.onUpdate(a3);
        }
        e4.__version = a3.version;
      })(o2, e3, a2) : n2.bindTexture(t2.TEXTURE_CUBE_MAP, o2.__webglTexture, t2.TEXTURE0 + a2);
    }, this.rebindTextures = function(e3, n3, r2) {
      const s2 = i.get(e3);
      void 0 !== n3 && U2(s2.__webglFramebuffer, e3, e3.texture, t2.COLOR_ATTACHMENT0, t2.TEXTURE_2D, 0), void 0 !== r2 && N2(e3);
    }, this.setupRenderTarget = function(e3) {
      const r2 = e3.texture, o2 = i.get(e3), l2 = i.get(r2);
      e3.addEventListener("dispose", b);
      const c2 = e3.textures, h2 = true === e3.isWebGLCubeRenderTarget, u3 = c2.length > 1;
      if (u3 || (void 0 === l2.__webglTexture && (l2.__webglTexture = t2.createTexture()), l2.__version = r2.version, a.memory.textures++), h2) {
        o2.__webglFramebuffer = [];
        for (let e4 = 0; e4 < 6; e4++) if (r2.mipmaps && r2.mipmaps.length > 0) {
          o2.__webglFramebuffer[e4] = [];
          for (let n3 = 0; n3 < r2.mipmaps.length; n3++) o2.__webglFramebuffer[e4][n3] = t2.createFramebuffer();
        } else o2.__webglFramebuffer[e4] = t2.createFramebuffer();
      } else {
        if (r2.mipmaps && r2.mipmaps.length > 0) {
          o2.__webglFramebuffer = [];
          for (let e4 = 0; e4 < r2.mipmaps.length; e4++) o2.__webglFramebuffer[e4] = t2.createFramebuffer();
        } else o2.__webglFramebuffer = t2.createFramebuffer();
        if (u3) for (let e4 = 0, n3 = c2.length; e4 < n3; e4++) {
          const n4 = i.get(c2[e4]);
          void 0 === n4.__webglTexture && (n4.__webglTexture = t2.createTexture(), a.memory.textures++);
        }
        if (e3.samples > 0 && false === z2(e3)) {
          o2.__webglMultisampledFramebuffer = t2.createFramebuffer(), o2.__webglColorRenderbuffer = [], n2.bindFramebuffer(t2.FRAMEBUFFER, o2.__webglMultisampledFramebuffer);
          for (let n3 = 0; n3 < c2.length; n3++) {
            const i2 = c2[n3];
            o2.__webglColorRenderbuffer[n3] = t2.createRenderbuffer(), t2.bindRenderbuffer(t2.RENDERBUFFER, o2.__webglColorRenderbuffer[n3]);
            const r3 = s.convert(i2.format, i2.colorSpace), a2 = s.convert(i2.type), l3 = x(i2.internalFormat, r3, a2, i2.colorSpace, true === e3.isXRRenderTarget), h3 = B3(e3);
            t2.renderbufferStorageMultisample(t2.RENDERBUFFER, h3, l3, e3.width, e3.height), t2.framebufferRenderbuffer(t2.FRAMEBUFFER, t2.COLOR_ATTACHMENT0 + n3, t2.RENDERBUFFER, o2.__webglColorRenderbuffer[n3]);
          }
          t2.bindRenderbuffer(t2.RENDERBUFFER, null), e3.depthBuffer && (o2.__webglDepthRenderbuffer = t2.createRenderbuffer(), D2(o2.__webglDepthRenderbuffer, e3, true)), n2.bindFramebuffer(t2.FRAMEBUFFER, null);
        }
      }
      if (h2) {
        n2.bindTexture(t2.TEXTURE_CUBE_MAP, l2.__webglTexture), I2(t2.TEXTURE_CUBE_MAP, r2);
        for (let n3 = 0; n3 < 6; n3++) if (r2.mipmaps && r2.mipmaps.length > 0) for (let i2 = 0; i2 < r2.mipmaps.length; i2++) U2(o2.__webglFramebuffer[n3][i2], e3, r2, t2.COLOR_ATTACHMENT0, t2.TEXTURE_CUBE_MAP_POSITIVE_X + n3, i2);
        else U2(o2.__webglFramebuffer[n3], e3, r2, t2.COLOR_ATTACHMENT0, t2.TEXTURE_CUBE_MAP_POSITIVE_X + n3, 0);
        g2(r2) && v(t2.TEXTURE_CUBE_MAP), n2.unbindTexture();
      } else if (u3) {
        for (let r3 = 0, s2 = c2.length; r3 < s2; r3++) {
          const s3 = c2[r3], a2 = i.get(s3);
          n2.bindTexture(t2.TEXTURE_2D, a2.__webglTexture), I2(t2.TEXTURE_2D, s3), U2(o2.__webglFramebuffer, e3, s3, t2.COLOR_ATTACHMENT0 + r3, t2.TEXTURE_2D, 0), g2(s3) && v(t2.TEXTURE_2D);
        }
        n2.unbindTexture();
      } else {
        let i2 = t2.TEXTURE_2D;
        if ((e3.isWebGL3DRenderTarget || e3.isWebGLArrayRenderTarget) && (i2 = e3.isWebGL3DRenderTarget ? t2.TEXTURE_3D : t2.TEXTURE_2D_ARRAY), n2.bindTexture(i2, l2.__webglTexture), I2(i2, r2), r2.mipmaps && r2.mipmaps.length > 0) for (let n3 = 0; n3 < r2.mipmaps.length; n3++) U2(o2.__webglFramebuffer[n3], e3, r2, t2.COLOR_ATTACHMENT0, i2, n3);
        else U2(o2.__webglFramebuffer, e3, r2, t2.COLOR_ATTACHMENT0, i2, 0);
        g2(r2) && v(i2), n2.unbindTexture();
      }
      e3.depthBuffer && N2(e3);
    }, this.updateRenderTargetMipmap = function(t3) {
      const e3 = t3.textures;
      for (let r2 = 0, s2 = e3.length; r2 < s2; r2++) {
        const s3 = e3[r2];
        if (g2(s3)) {
          const e4 = _(t3), r3 = i.get(s3).__webglTexture;
          n2.bindTexture(e4, r3), v(e4), n2.unbindTexture();
        }
      }
    }, this.updateMultisampleRenderTarget = function(e3) {
      if (e3.samples > 0) {
        if (false === z2(e3)) {
          const r2 = e3.textures, s2 = e3.width, a2 = e3.height;
          let o2 = t2.COLOR_BUFFER_BIT;
          const c2 = e3.stencilBuffer ? t2.DEPTH_STENCIL_ATTACHMENT : t2.DEPTH_ATTACHMENT, h2 = i.get(e3), u3 = r2.length > 1;
          if (u3) for (let e4 = 0; e4 < r2.length; e4++) n2.bindFramebuffer(t2.FRAMEBUFFER, h2.__webglMultisampledFramebuffer), t2.framebufferRenderbuffer(t2.FRAMEBUFFER, t2.COLOR_ATTACHMENT0 + e4, t2.RENDERBUFFER, null), n2.bindFramebuffer(t2.FRAMEBUFFER, h2.__webglFramebuffer), t2.framebufferTexture2D(t2.DRAW_FRAMEBUFFER, t2.COLOR_ATTACHMENT0 + e4, t2.TEXTURE_2D, null, 0);
          n2.bindFramebuffer(t2.READ_FRAMEBUFFER, h2.__webglMultisampledFramebuffer), n2.bindFramebuffer(t2.DRAW_FRAMEBUFFER, h2.__webglFramebuffer);
          for (let n3 = 0; n3 < r2.length; n3++) {
            if (e3.resolveDepthBuffer && (e3.depthBuffer && (o2 |= t2.DEPTH_BUFFER_BIT), e3.stencilBuffer && e3.resolveStencilBuffer && (o2 |= t2.STENCIL_BUFFER_BIT)), u3) {
              t2.framebufferRenderbuffer(t2.READ_FRAMEBUFFER, t2.COLOR_ATTACHMENT0, t2.RENDERBUFFER, h2.__webglColorRenderbuffer[n3]);
              const e4 = i.get(r2[n3]).__webglTexture;
              t2.framebufferTexture2D(t2.DRAW_FRAMEBUFFER, t2.COLOR_ATTACHMENT0, t2.TEXTURE_2D, e4, 0);
            }
            t2.blitFramebuffer(0, 0, s2, a2, 0, 0, s2, a2, o2, t2.NEAREST), true === l && (O2.length = 0, F2.length = 0, O2.push(t2.COLOR_ATTACHMENT0 + n3), e3.depthBuffer && false === e3.resolveDepthBuffer && (O2.push(c2), F2.push(c2), t2.invalidateFramebuffer(t2.DRAW_FRAMEBUFFER, F2)), t2.invalidateFramebuffer(t2.READ_FRAMEBUFFER, O2));
          }
          if (n2.bindFramebuffer(t2.READ_FRAMEBUFFER, null), n2.bindFramebuffer(t2.DRAW_FRAMEBUFFER, null), u3) for (let e4 = 0; e4 < r2.length; e4++) {
            n2.bindFramebuffer(t2.FRAMEBUFFER, h2.__webglMultisampledFramebuffer), t2.framebufferRenderbuffer(t2.FRAMEBUFFER, t2.COLOR_ATTACHMENT0 + e4, t2.RENDERBUFFER, h2.__webglColorRenderbuffer[e4]);
            const s3 = i.get(r2[e4]).__webglTexture;
            n2.bindFramebuffer(t2.FRAMEBUFFER, h2.__webglFramebuffer), t2.framebufferTexture2D(t2.DRAW_FRAMEBUFFER, t2.COLOR_ATTACHMENT0 + e4, t2.TEXTURE_2D, s3, 0);
          }
          n2.bindFramebuffer(t2.DRAW_FRAMEBUFFER, h2.__webglMultisampledFramebuffer);
        } else if (e3.depthBuffer && false === e3.resolveDepthBuffer && l) {
          const n3 = e3.stencilBuffer ? t2.DEPTH_STENCIL_ATTACHMENT : t2.DEPTH_ATTACHMENT;
          t2.invalidateFramebuffer(t2.DRAW_FRAMEBUFFER, [n3]);
        }
      }
    }, this.setupDepthRenderbuffer = N2, this.setupFrameBufferTexture = U2, this.useMultisampledRTT = z2;
  }
  function Wl(t2, e2) {
    return { convert: function(n2, i = "") {
      let r;
      const s = ai.getTransfer(i);
      if (n2 === Et) return t2.UNSIGNED_BYTE;
      if (n2 === Dt) return t2.UNSIGNED_SHORT_4_4_4_4;
      if (n2 === Nt) return t2.UNSIGNED_SHORT_5_5_5_1;
      if (n2 === Ft) return t2.UNSIGNED_INT_5_9_9_9_REV;
      if (n2 === At) return t2.BYTE;
      if (n2 === Rt) return t2.SHORT;
      if (n2 === Ct) return t2.UNSIGNED_SHORT;
      if (n2 === It) return t2.INT;
      if (n2 === Pt) return t2.UNSIGNED_INT;
      if (n2 === Lt) return t2.FLOAT;
      if (n2 === Ut) return t2.HALF_FLOAT;
      if (n2 === Bt) return t2.ALPHA;
      if (n2 === zt) return t2.RGB;
      if (n2 === kt) return t2.RGBA;
      if (n2 === Vt) return t2.LUMINANCE;
      if (n2 === Ht) return t2.LUMINANCE_ALPHA;
      if (n2 === Gt) return t2.DEPTH_COMPONENT;
      if (n2 === Wt) return t2.DEPTH_STENCIL;
      if (n2 === Xt) return t2.RED;
      if (n2 === jt) return t2.RED_INTEGER;
      if (n2 === qt) return t2.RG;
      if (n2 === Yt) return t2.RG_INTEGER;
      if (n2 === Jt) return t2.RGBA_INTEGER;
      if (n2 === Kt || n2 === $t || n2 === Qt || n2 === te) if (s === Qe) {
        if (r = e2.get("WEBGL_compressed_texture_s3tc_srgb"), null === r) return null;
        if (n2 === Kt) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
        if (n2 === $t) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
        if (n2 === Qt) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
        if (n2 === te) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
      } else {
        if (r = e2.get("WEBGL_compressed_texture_s3tc"), null === r) return null;
        if (n2 === Kt) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n2 === $t) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n2 === Qt) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n2 === te) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      }
      if (n2 === ee || n2 === ne || n2 === ie || n2 === re) {
        if (r = e2.get("WEBGL_compressed_texture_pvrtc"), null === r) return null;
        if (n2 === ee) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n2 === ne) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n2 === ie) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n2 === re) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      }
      if (n2 === se || n2 === ae || n2 === oe) {
        if (r = e2.get("WEBGL_compressed_texture_etc"), null === r) return null;
        if (n2 === se || n2 === ae) return s === Qe ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n2 === oe) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      }
      if (n2 === le || n2 === ce || n2 === he || n2 === ue || n2 === de || n2 === pe || n2 === me || n2 === fe || n2 === ge || n2 === ve || n2 === _e || n2 === xe || n2 === ye || n2 === Me) {
        if (r = e2.get("WEBGL_compressed_texture_astc"), null === r) return null;
        if (n2 === le) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n2 === ce) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n2 === he) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n2 === ue) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n2 === de) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n2 === pe) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n2 === me) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n2 === fe) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n2 === ge) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n2 === ve) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n2 === _e) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n2 === xe) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n2 === ye) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n2 === Me) return s === Qe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      }
      if (n2 === Se || n2 === be || n2 === Te) {
        if (r = e2.get("EXT_texture_compression_bptc"), null === r) return null;
        if (n2 === Se) return s === Qe ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n2 === be) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n2 === Te) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      }
      if (n2 === we || n2 === Ee || n2 === Ae || n2 === Re) {
        if (r = e2.get("EXT_texture_compression_rgtc"), null === r) return null;
        if (n2 === Se) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n2 === Ee) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n2 === Ae) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n2 === Re) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      }
      return n2 === Ot ? t2.UNSIGNED_INT_24_8 : void 0 !== t2[n2] ? t2[n2] : null;
    } };
  }
  var Xl = class extends Js {
    constructor(t2 = []) {
      super(), this.isArrayCamera = true, this.cameras = t2;
    }
  };
  var jl = class extends Lr {
    constructor() {
      super(), this.isGroup = true, this.type = "Group";
    }
  };
  var ql = { type: "move" };
  var Yl = class {
    constructor() {
      this._targetRay = null, this._grip = null, this._hand = null;
    }
    getHandSpace() {
      return null === this._hand && (this._hand = new jl(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
    }
    getTargetRaySpace() {
      return null === this._targetRay && (this._targetRay = new jl(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new Ci(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new Ci()), this._targetRay;
    }
    getGripSpace() {
      return null === this._grip && (this._grip = new jl(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new Ci(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new Ci()), this._grip;
    }
    dispatchEvent(t2) {
      return null !== this._targetRay && this._targetRay.dispatchEvent(t2), null !== this._grip && this._grip.dispatchEvent(t2), null !== this._hand && this._hand.dispatchEvent(t2), this;
    }
    connect(t2) {
      if (t2 && t2.hand) {
        const e2 = this._hand;
        if (e2) for (const n2 of t2.hand.values()) this._getHandJoint(e2, n2);
      }
      return this.dispatchEvent({ type: "connected", data: t2 }), this;
    }
    disconnect(t2) {
      return this.dispatchEvent({ type: "disconnected", data: t2 }), null !== this._targetRay && (this._targetRay.visible = false), null !== this._grip && (this._grip.visible = false), null !== this._hand && (this._hand.visible = false), this;
    }
    update(t2, e2, n2) {
      let i = null, r = null, s = null;
      const a = this._targetRay, o = this._grip, l = this._hand;
      if (t2 && "visible-blurred" !== e2.session.visibilityState) {
        if (l && t2.hand) {
          s = true;
          for (const i3 of t2.hand.values()) {
            const t3 = e2.getJointPose(i3, n2), r3 = this._getHandJoint(l, i3);
            null !== t3 && (r3.matrix.fromArray(t3.transform.matrix), r3.matrix.decompose(r3.position, r3.rotation, r3.scale), r3.matrixWorldNeedsUpdate = true, r3.jointRadius = t3.radius), r3.visible = null !== t3;
          }
          const i2 = l.joints["index-finger-tip"], r2 = l.joints["thumb-tip"], a2 = i2.position.distanceTo(r2.position), o2 = 0.02, c = 5e-3;
          l.inputState.pinching && a2 > o2 + c ? (l.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: t2.handedness, target: this })) : !l.inputState.pinching && a2 <= o2 - c && (l.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: t2.handedness, target: this }));
        } else null !== o && t2.gripSpace && (r = e2.getPose(t2.gripSpace, n2), null !== r && (o.matrix.fromArray(r.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = true, r.linearVelocity ? (o.hasLinearVelocity = true, o.linearVelocity.copy(r.linearVelocity)) : o.hasLinearVelocity = false, r.angularVelocity ? (o.hasAngularVelocity = true, o.angularVelocity.copy(r.angularVelocity)) : o.hasAngularVelocity = false));
        null !== a && (i = e2.getPose(t2.targetRaySpace, n2), null === i && null !== r && (i = r), null !== i && (a.matrix.fromArray(i.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = true, i.linearVelocity ? (a.hasLinearVelocity = true, a.linearVelocity.copy(i.linearVelocity)) : a.hasLinearVelocity = false, i.angularVelocity ? (a.hasAngularVelocity = true, a.angularVelocity.copy(i.angularVelocity)) : a.hasAngularVelocity = false, this.dispatchEvent(ql)));
      }
      return null !== a && (a.visible = null !== i), null !== o && (o.visible = null !== r), null !== l && (l.visible = null !== s), this;
    }
    _getHandJoint(t2, e2) {
      if (void 0 === t2.joints[e2.jointName]) {
        const n2 = new jl();
        n2.matrixAutoUpdate = false, n2.visible = false, t2.joints[e2.jointName] = n2, t2.add(n2);
      }
      return t2.joints[e2.jointName];
    }
  };
  var Zl = class {
    constructor() {
      this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
    }
    init(t2, e2, n2) {
      if (null === this.texture) {
        const i = new yi();
        t2.properties.get(i).__webglTexture = e2.texture, e2.depthNear == n2.depthNear && e2.depthFar == n2.depthFar || (this.depthNear = e2.depthNear, this.depthFar = e2.depthFar), this.texture = i;
      }
    }
    getMesh(t2) {
      if (null !== this.texture && null === this.mesh) {
        const e2 = t2.cameras[0].viewport, n2 = new Xs({ vertexShader: "\nvoid main() {\n\n	gl_Position = vec4( position, 1.0 );\n\n}", fragmentShader: "\nuniform sampler2DArray depthColor;\nuniform float depthWidth;\nuniform float depthHeight;\n\nvoid main() {\n\n	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );\n\n	if ( coord.x >= 1.0 ) {\n\n		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;\n\n	} else {\n\n		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;\n\n	}\n\n}", uniforms: { depthColor: { value: this.texture }, depthWidth: { value: e2.z }, depthHeight: { value: e2.w } } });
        this.mesh = new Bs(new ha(20, 20), n2);
      }
      return this.mesh;
    }
    reset() {
      this.texture = null, this.mesh = null;
    }
    getDepthTexture() {
      return this.texture;
    }
  };
  var Jl = class extends Bn {
    constructor(t2, e2) {
      super();
      const n2 = this;
      let i = null, r = 1, s = null, a = "local-floor", o = 1, l = null, c = null, h = null, u2 = null, d2 = null, p2 = null;
      const m = new Zl(), f = e2.getContextAttributes();
      let g2 = null, v = null;
      const _ = [], x = [], y2 = new Jn();
      let M3 = null;
      const S3 = new Js();
      S3.viewport = new Mi();
      const b = new Js();
      b.viewport = new Mi();
      const T = [S3, b], w2 = new Xl();
      let E2 = null, A2 = null;
      function R2(t3) {
        const e3 = x.indexOf(t3.inputSource);
        if (-1 === e3) return;
        const n3 = _[e3];
        void 0 !== n3 && (n3.update(t3.inputSource, t3.frame, l || s), n3.dispatchEvent({ type: t3.type, data: t3.inputSource }));
      }
      function C3() {
        i.removeEventListener("select", R2), i.removeEventListener("selectstart", R2), i.removeEventListener("selectend", R2), i.removeEventListener("squeeze", R2), i.removeEventListener("squeezestart", R2), i.removeEventListener("squeezeend", R2), i.removeEventListener("end", C3), i.removeEventListener("inputsourceschange", I2);
        for (let t3 = 0; t3 < _.length; t3++) {
          const e3 = x[t3];
          null !== e3 && (x[t3] = null, _[t3].disconnect(e3));
        }
        E2 = null, A2 = null, m.reset(), t2.setRenderTarget(g2), d2 = null, u2 = null, h = null, i = null, v = null, N2.stop(), n2.isPresenting = false, t2.setPixelRatio(M3), t2.setSize(y2.width, y2.height, false), n2.dispatchEvent({ type: "sessionend" });
      }
      function I2(t3) {
        for (let e3 = 0; e3 < t3.removed.length; e3++) {
          const n3 = t3.removed[e3], i2 = x.indexOf(n3);
          i2 >= 0 && (x[i2] = null, _[i2].disconnect(n3));
        }
        for (let e3 = 0; e3 < t3.added.length; e3++) {
          const n3 = t3.added[e3];
          let i2 = x.indexOf(n3);
          if (-1 === i2) {
            for (let t4 = 0; t4 < _.length; t4++) {
              if (t4 >= x.length) {
                x.push(n3), i2 = t4;
                break;
              }
              if (null === x[t4]) {
                x[t4] = n3, i2 = t4;
                break;
              }
            }
            if (-1 === i2) break;
          }
          const r2 = _[i2];
          r2 && r2.connect(n3);
        }
      }
      this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(t3) {
        let e3 = _[t3];
        return void 0 === e3 && (e3 = new Yl(), _[t3] = e3), e3.getTargetRaySpace();
      }, this.getControllerGrip = function(t3) {
        let e3 = _[t3];
        return void 0 === e3 && (e3 = new Yl(), _[t3] = e3), e3.getGripSpace();
      }, this.getHand = function(t3) {
        let e3 = _[t3];
        return void 0 === e3 && (e3 = new Yl(), _[t3] = e3), e3.getHandSpace();
      }, this.setFramebufferScaleFactor = function(t3) {
        r = t3, true === n2.isPresenting && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
      }, this.setReferenceSpaceType = function(t3) {
        a = t3, true === n2.isPresenting && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
      }, this.getReferenceSpace = function() {
        return l || s;
      }, this.setReferenceSpace = function(t3) {
        l = t3;
      }, this.getBaseLayer = function() {
        return null !== u2 ? u2 : d2;
      }, this.getBinding = function() {
        return h;
      }, this.getFrame = function() {
        return p2;
      }, this.getSession = function() {
        return i;
      }, this.setSession = async function(c2) {
        if (i = c2, null !== i) {
          if (g2 = t2.getRenderTarget(), i.addEventListener("select", R2), i.addEventListener("selectstart", R2), i.addEventListener("selectend", R2), i.addEventListener("squeeze", R2), i.addEventListener("squeezestart", R2), i.addEventListener("squeezeend", R2), i.addEventListener("end", C3), i.addEventListener("inputsourceschange", I2), true !== f.xrCompatible && await e2.makeXRCompatible(), M3 = t2.getPixelRatio(), t2.getSize(y2), void 0 === i.renderState.layers) {
            const n3 = { antialias: f.antialias, alpha: true, depth: f.depth, stencil: f.stencil, framebufferScaleFactor: r };
            d2 = new XRWebGLLayer(i, e2, n3), i.updateRenderState({ baseLayer: d2 }), t2.setPixelRatio(1), t2.setSize(d2.framebufferWidth, d2.framebufferHeight, false), v = new bi(d2.framebufferWidth, d2.framebufferHeight, { format: kt, type: Et, colorSpace: t2.outputColorSpace, stencilBuffer: f.stencil });
          } else {
            let n3 = null, s2 = null, a2 = null;
            f.depth && (a2 = f.stencil ? e2.DEPTH24_STENCIL8 : e2.DEPTH_COMPONENT24, n3 = f.stencil ? Wt : Gt, s2 = f.stencil ? Ot : Pt);
            const o2 = { colorFormat: e2.RGBA8, depthFormat: a2, scaleFactor: r };
            h = new XRWebGLBinding(i, e2), u2 = h.createProjectionLayer(o2), i.updateRenderState({ layers: [u2] }), t2.setPixelRatio(1), t2.setSize(u2.textureWidth, u2.textureHeight, false), v = new bi(u2.textureWidth, u2.textureHeight, { format: kt, type: Et, depthTexture: new Ya(u2.textureWidth, u2.textureHeight, s2, void 0, void 0, void 0, void 0, void 0, void 0, n3), stencilBuffer: f.stencil, colorSpace: t2.outputColorSpace, samples: f.antialias ? 4 : 0, resolveDepthBuffer: false === u2.ignoreDepthValues });
          }
          v.isXRRenderTarget = true, this.setFoveation(o), l = null, s = await i.requestReferenceSpace(a), N2.setContext(i), N2.start(), n2.isPresenting = true, n2.dispatchEvent({ type: "sessionstart" });
        }
      }, this.getEnvironmentBlendMode = function() {
        if (null !== i) return i.environmentBlendMode;
      }, this.getDepthTexture = function() {
        return m.getDepthTexture();
      };
      const P2 = new Ci(), L2 = new Ci();
      function U2(t3, e3) {
        null === e3 ? t3.matrixWorld.copy(t3.matrix) : t3.matrixWorld.multiplyMatrices(e3.matrixWorld, t3.matrix), t3.matrixWorldInverse.copy(t3.matrixWorld).invert();
      }
      this.updateCamera = function(t3) {
        if (null === i) return;
        let e3 = t3.near, n3 = t3.far;
        null !== m.texture && (m.depthNear > 0 && (e3 = m.depthNear), m.depthFar > 0 && (n3 = m.depthFar)), w2.near = b.near = S3.near = e3, w2.far = b.far = S3.far = n3, E2 === w2.near && A2 === w2.far || (i.updateRenderState({ depthNear: w2.near, depthFar: w2.far }), E2 = w2.near, A2 = w2.far), S3.layers.mask = 2 | t3.layers.mask, b.layers.mask = 4 | t3.layers.mask, w2.layers.mask = S3.layers.mask | b.layers.mask;
        const r2 = t3.parent, s2 = w2.cameras;
        U2(w2, r2);
        for (let t4 = 0; t4 < s2.length; t4++) U2(s2[t4], r2);
        2 === s2.length ? (function(t4, e4, n4) {
          P2.setFromMatrixPosition(e4.matrixWorld), L2.setFromMatrixPosition(n4.matrixWorld);
          const i2 = P2.distanceTo(L2), r3 = e4.projectionMatrix.elements, s3 = n4.projectionMatrix.elements, a2 = r3[14] / (r3[10] - 1), o2 = r3[14] / (r3[10] + 1), l2 = (r3[9] + 1) / r3[5], c2 = (r3[9] - 1) / r3[5], h2 = (r3[8] - 1) / r3[0], u3 = (s3[8] + 1) / s3[0], d3 = a2 * h2, p3 = a2 * u3, m2 = i2 / (-h2 + u3), f2 = m2 * -h2;
          if (e4.matrixWorld.decompose(t4.position, t4.quaternion, t4.scale), t4.translateX(f2), t4.translateZ(m2), t4.matrixWorld.compose(t4.position, t4.quaternion, t4.scale), t4.matrixWorldInverse.copy(t4.matrixWorld).invert(), -1 === r3[10]) t4.projectionMatrix.copy(e4.projectionMatrix), t4.projectionMatrixInverse.copy(e4.projectionMatrixInverse);
          else {
            const e5 = a2 + m2, n5 = o2 + m2, r4 = d3 - f2, s4 = p3 + (i2 - f2), h3 = l2 * o2 / n5 * e5, u4 = c2 * o2 / n5 * e5;
            t4.projectionMatrix.makePerspective(r4, s4, h3, u4, e5, n5), t4.projectionMatrixInverse.copy(t4.projectionMatrix).invert();
          }
        })(w2, S3, b) : w2.projectionMatrix.copy(S3.projectionMatrix), (function(t4, e4, n4) {
          null === n4 ? t4.matrix.copy(e4.matrixWorld) : (t4.matrix.copy(n4.matrixWorld), t4.matrix.invert(), t4.matrix.multiply(e4.matrixWorld));
          t4.matrix.decompose(t4.position, t4.quaternion, t4.scale), t4.updateMatrixWorld(true), t4.projectionMatrix.copy(e4.projectionMatrix), t4.projectionMatrixInverse.copy(e4.projectionMatrixInverse), t4.isPerspectiveCamera && (t4.fov = 2 * Hn * Math.atan(1 / t4.projectionMatrix.elements[5]), t4.zoom = 1);
        })(t3, w2, r2);
      }, this.getCamera = function() {
        return w2;
      }, this.getFoveation = function() {
        if (null !== u2 || null !== d2) return o;
      }, this.setFoveation = function(t3) {
        o = t3, null !== u2 && (u2.fixedFoveation = t3), null !== d2 && void 0 !== d2.fixedFoveation && (d2.fixedFoveation = t3);
      }, this.hasDepthSensing = function() {
        return null !== m.texture;
      }, this.getDepthSensingMesh = function() {
        return m.getMesh(w2);
      };
      let D2 = null;
      const N2 = new la();
      N2.setAnimationLoop((function(e3, r2) {
        if (c = r2.getViewerPose(l || s), p2 = r2, null !== c) {
          const e4 = c.views;
          null !== d2 && (t2.setRenderTargetFramebuffer(v, d2.framebuffer), t2.setRenderTarget(v));
          let n3 = false;
          e4.length !== w2.cameras.length && (w2.cameras.length = 0, n3 = true);
          for (let i2 = 0; i2 < e4.length; i2++) {
            const r4 = e4[i2];
            let s2 = null;
            if (null !== d2) s2 = d2.getViewport(r4);
            else {
              const e5 = h.getViewSubImage(u2, r4);
              s2 = e5.viewport, 0 === i2 && (t2.setRenderTargetTextures(v, e5.colorTexture, u2.ignoreDepthValues ? void 0 : e5.depthStencilTexture), t2.setRenderTarget(v));
            }
            let a2 = T[i2];
            void 0 === a2 && (a2 = new Js(), a2.layers.enable(i2), a2.viewport = new Mi(), T[i2] = a2), a2.matrix.fromArray(r4.transform.matrix), a2.matrix.decompose(a2.position, a2.quaternion, a2.scale), a2.projectionMatrix.fromArray(r4.projectionMatrix), a2.projectionMatrixInverse.copy(a2.projectionMatrix).invert(), a2.viewport.set(s2.x, s2.y, s2.width, s2.height), 0 === i2 && (w2.matrix.copy(a2.matrix), w2.matrix.decompose(w2.position, w2.quaternion, w2.scale)), true === n3 && w2.cameras.push(a2);
          }
          const r3 = i.enabledFeatures;
          if (r3 && r3.includes("depth-sensing")) {
            const n4 = h.getDepthInformation(e4[0]);
            n4 && n4.isValid && n4.texture && m.init(t2, n4, i.renderState);
          }
        }
        for (let t3 = 0; t3 < _.length; t3++) {
          const e4 = x[t3], n3 = _[t3];
          null !== e4 && void 0 !== n3 && n3.update(e4, r2, l || s);
        }
        D2 && D2(e3, r2), r2.detectedPlanes && n2.dispatchEvent({ type: "planesdetected", data: r2 }), p2 = null;
      })), this.setAnimationLoop = function(t3) {
        D2 = t3;
      }, this.dispose = function() {
      };
    }
  };
  var Kl = new fr();
  var $l = new sr();
  function Ql(t2, e2) {
    function n2(t3, e3) {
      true === t3.matrixAutoUpdate && t3.updateMatrix(), e3.value.copy(t3.matrix);
    }
    function i(t3, i2) {
      t3.opacity.value = i2.opacity, i2.color && t3.diffuse.value.copy(i2.color), i2.emissive && t3.emissive.value.copy(i2.emissive).multiplyScalar(i2.emissiveIntensity), i2.map && (t3.map.value = i2.map, n2(i2.map, t3.mapTransform)), i2.alphaMap && (t3.alphaMap.value = i2.alphaMap, n2(i2.alphaMap, t3.alphaMapTransform)), i2.bumpMap && (t3.bumpMap.value = i2.bumpMap, n2(i2.bumpMap, t3.bumpMapTransform), t3.bumpScale.value = i2.bumpScale, 1 === i2.side && (t3.bumpScale.value *= -1)), i2.normalMap && (t3.normalMap.value = i2.normalMap, n2(i2.normalMap, t3.normalMapTransform), t3.normalScale.value.copy(i2.normalScale), 1 === i2.side && t3.normalScale.value.negate()), i2.displacementMap && (t3.displacementMap.value = i2.displacementMap, n2(i2.displacementMap, t3.displacementMapTransform), t3.displacementScale.value = i2.displacementScale, t3.displacementBias.value = i2.displacementBias), i2.emissiveMap && (t3.emissiveMap.value = i2.emissiveMap, n2(i2.emissiveMap, t3.emissiveMapTransform)), i2.specularMap && (t3.specularMap.value = i2.specularMap, n2(i2.specularMap, t3.specularMapTransform)), i2.alphaTest > 0 && (t3.alphaTest.value = i2.alphaTest);
      const r = e2.get(i2), s = r.envMap, a = r.envMapRotation;
      s && (t3.envMap.value = s, Kl.copy(a), Kl.x *= -1, Kl.y *= -1, Kl.z *= -1, s.isCubeTexture && false === s.isRenderTargetTexture && (Kl.y *= -1, Kl.z *= -1), t3.envMapRotation.value.setFromMatrix4($l.makeRotationFromEuler(Kl)), t3.flipEnvMap.value = s.isCubeTexture && false === s.isRenderTargetTexture ? -1 : 1, t3.reflectivity.value = i2.reflectivity, t3.ior.value = i2.ior, t3.refractionRatio.value = i2.refractionRatio), i2.lightMap && (t3.lightMap.value = i2.lightMap, t3.lightMapIntensity.value = i2.lightMapIntensity, n2(i2.lightMap, t3.lightMapTransform)), i2.aoMap && (t3.aoMap.value = i2.aoMap, t3.aoMapIntensity.value = i2.aoMapIntensity, n2(i2.aoMap, t3.aoMapTransform));
    }
    return { refreshFogUniforms: function(e3, n3) {
      n3.color.getRGB(e3.fogColor.value, Gs(t2)), n3.isFog ? (e3.fogNear.value = n3.near, e3.fogFar.value = n3.far) : n3.isFogExp2 && (e3.fogDensity.value = n3.density);
    }, refreshMaterialUniforms: function(t3, r, s, a, o) {
      r.isMeshBasicMaterial || r.isMeshLambertMaterial ? i(t3, r) : r.isMeshToonMaterial ? (i(t3, r), (function(t4, e3) {
        e3.gradientMap && (t4.gradientMap.value = e3.gradientMap);
      })(t3, r)) : r.isMeshPhongMaterial ? (i(t3, r), (function(t4, e3) {
        t4.specular.value.copy(e3.specular), t4.shininess.value = Math.max(e3.shininess, 1e-4);
      })(t3, r)) : r.isMeshStandardMaterial ? (i(t3, r), (function(t4, e3) {
        t4.metalness.value = e3.metalness, e3.metalnessMap && (t4.metalnessMap.value = e3.metalnessMap, n2(e3.metalnessMap, t4.metalnessMapTransform));
        t4.roughness.value = e3.roughness, e3.roughnessMap && (t4.roughnessMap.value = e3.roughnessMap, n2(e3.roughnessMap, t4.roughnessMapTransform));
        e3.envMap && (t4.envMapIntensity.value = e3.envMapIntensity);
      })(t3, r), r.isMeshPhysicalMaterial && (function(t4, e3, i2) {
        t4.ior.value = e3.ior, e3.sheen > 0 && (t4.sheenColor.value.copy(e3.sheenColor).multiplyScalar(e3.sheen), t4.sheenRoughness.value = e3.sheenRoughness, e3.sheenColorMap && (t4.sheenColorMap.value = e3.sheenColorMap, n2(e3.sheenColorMap, t4.sheenColorMapTransform)), e3.sheenRoughnessMap && (t4.sheenRoughnessMap.value = e3.sheenRoughnessMap, n2(e3.sheenRoughnessMap, t4.sheenRoughnessMapTransform)));
        e3.clearcoat > 0 && (t4.clearcoat.value = e3.clearcoat, t4.clearcoatRoughness.value = e3.clearcoatRoughness, e3.clearcoatMap && (t4.clearcoatMap.value = e3.clearcoatMap, n2(e3.clearcoatMap, t4.clearcoatMapTransform)), e3.clearcoatRoughnessMap && (t4.clearcoatRoughnessMap.value = e3.clearcoatRoughnessMap, n2(e3.clearcoatRoughnessMap, t4.clearcoatRoughnessMapTransform)), e3.clearcoatNormalMap && (t4.clearcoatNormalMap.value = e3.clearcoatNormalMap, n2(e3.clearcoatNormalMap, t4.clearcoatNormalMapTransform), t4.clearcoatNormalScale.value.copy(e3.clearcoatNormalScale), 1 === e3.side && t4.clearcoatNormalScale.value.negate()));
        e3.dispersion > 0 && (t4.dispersion.value = e3.dispersion);
        e3.iridescence > 0 && (t4.iridescence.value = e3.iridescence, t4.iridescenceIOR.value = e3.iridescenceIOR, t4.iridescenceThicknessMinimum.value = e3.iridescenceThicknessRange[0], t4.iridescenceThicknessMaximum.value = e3.iridescenceThicknessRange[1], e3.iridescenceMap && (t4.iridescenceMap.value = e3.iridescenceMap, n2(e3.iridescenceMap, t4.iridescenceMapTransform)), e3.iridescenceThicknessMap && (t4.iridescenceThicknessMap.value = e3.iridescenceThicknessMap, n2(e3.iridescenceThicknessMap, t4.iridescenceThicknessMapTransform)));
        e3.transmission > 0 && (t4.transmission.value = e3.transmission, t4.transmissionSamplerMap.value = i2.texture, t4.transmissionSamplerSize.value.set(i2.width, i2.height), e3.transmissionMap && (t4.transmissionMap.value = e3.transmissionMap, n2(e3.transmissionMap, t4.transmissionMapTransform)), t4.thickness.value = e3.thickness, e3.thicknessMap && (t4.thicknessMap.value = e3.thicknessMap, n2(e3.thicknessMap, t4.thicknessMapTransform)), t4.attenuationDistance.value = e3.attenuationDistance, t4.attenuationColor.value.copy(e3.attenuationColor));
        e3.anisotropy > 0 && (t4.anisotropyVector.value.set(e3.anisotropy * Math.cos(e3.anisotropyRotation), e3.anisotropy * Math.sin(e3.anisotropyRotation)), e3.anisotropyMap && (t4.anisotropyMap.value = e3.anisotropyMap, n2(e3.anisotropyMap, t4.anisotropyMapTransform)));
        t4.specularIntensity.value = e3.specularIntensity, t4.specularColor.value.copy(e3.specularColor), e3.specularColorMap && (t4.specularColorMap.value = e3.specularColorMap, n2(e3.specularColorMap, t4.specularColorMapTransform));
        e3.specularIntensityMap && (t4.specularIntensityMap.value = e3.specularIntensityMap, n2(e3.specularIntensityMap, t4.specularIntensityMapTransform));
      })(t3, r, o)) : r.isMeshMatcapMaterial ? (i(t3, r), (function(t4, e3) {
        e3.matcap && (t4.matcap.value = e3.matcap);
      })(t3, r)) : r.isMeshDepthMaterial ? i(t3, r) : r.isMeshDistanceMaterial ? (i(t3, r), (function(t4, n3) {
        const i2 = e2.get(n3).light;
        t4.referencePosition.value.setFromMatrixPosition(i2.matrixWorld), t4.nearDistance.value = i2.shadow.camera.near, t4.farDistance.value = i2.shadow.camera.far;
      })(t3, r)) : r.isMeshNormalMaterial ? i(t3, r) : r.isLineBasicMaterial ? ((function(t4, e3) {
        t4.diffuse.value.copy(e3.color), t4.opacity.value = e3.opacity, e3.map && (t4.map.value = e3.map, n2(e3.map, t4.mapTransform));
      })(t3, r), r.isLineDashedMaterial && (function(t4, e3) {
        t4.dashSize.value = e3.dashSize, t4.totalSize.value = e3.dashSize + e3.gapSize, t4.scale.value = e3.scale;
      })(t3, r)) : r.isPointsMaterial ? (function(t4, e3, i2, r2) {
        t4.diffuse.value.copy(e3.color), t4.opacity.value = e3.opacity, t4.size.value = e3.size * i2, t4.scale.value = 0.5 * r2, e3.map && (t4.map.value = e3.map, n2(e3.map, t4.uvTransform));
        e3.alphaMap && (t4.alphaMap.value = e3.alphaMap, n2(e3.alphaMap, t4.alphaMapTransform));
        e3.alphaTest > 0 && (t4.alphaTest.value = e3.alphaTest);
      })(t3, r, s, a) : r.isSpriteMaterial ? (function(t4, e3) {
        t4.diffuse.value.copy(e3.color), t4.opacity.value = e3.opacity, t4.rotation.value = e3.rotation, e3.map && (t4.map.value = e3.map, n2(e3.map, t4.mapTransform));
        e3.alphaMap && (t4.alphaMap.value = e3.alphaMap, n2(e3.alphaMap, t4.alphaMapTransform));
        e3.alphaTest > 0 && (t4.alphaTest.value = e3.alphaTest);
      })(t3, r) : r.isShadowMaterial ? (t3.color.value.copy(r.color), t3.opacity.value = r.opacity) : r.isShaderMaterial && (r.uniformsNeedUpdate = false);
    } };
  }
  function tc(t2, e2, n2, i) {
    let r = {}, s = {}, a = [];
    const o = t2.getParameter(t2.MAX_UNIFORM_BUFFER_BINDINGS);
    function l(t3, e3, n3, i2) {
      const r2 = t3.value, s2 = e3 + "_" + n3;
      if (void 0 === i2[s2]) return i2[s2] = "number" == typeof r2 || "boolean" == typeof r2 ? r2 : r2.clone(), true;
      {
        const t4 = i2[s2];
        if ("number" == typeof r2 || "boolean" == typeof r2) {
          if (t4 !== r2) return i2[s2] = r2, true;
        } else if (false === t4.equals(r2)) return t4.copy(r2), true;
      }
      return false;
    }
    function c(t3) {
      const e3 = { boundary: 0, storage: 0 };
      return "number" == typeof t3 || "boolean" == typeof t3 ? (e3.boundary = 4, e3.storage = 4) : t3.isVector2 ? (e3.boundary = 8, e3.storage = 8) : t3.isVector3 || t3.isColor ? (e3.boundary = 16, e3.storage = 12) : t3.isVector4 ? (e3.boundary = 16, e3.storage = 16) : t3.isMatrix3 ? (e3.boundary = 48, e3.storage = 48) : t3.isMatrix4 ? (e3.boundary = 64, e3.storage = 64) : t3.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", t3), e3;
    }
    function h(e3) {
      const n3 = e3.target;
      n3.removeEventListener("dispose", h);
      const i2 = a.indexOf(n3.__bindingPointIndex);
      a.splice(i2, 1), t2.deleteBuffer(r[n3.id]), delete r[n3.id], delete s[n3.id];
    }
    return { bind: function(t3, e3) {
      const n3 = e3.program;
      i.uniformBlockBinding(t3, n3);
    }, update: function(n3, u2) {
      let d2 = r[n3.id];
      void 0 === d2 && (!(function(t3) {
        const e3 = t3.uniforms;
        let n4 = 0;
        const i2 = 16;
        for (let t4 = 0, r3 = e3.length; t4 < r3; t4++) {
          const r4 = Array.isArray(e3[t4]) ? e3[t4] : [e3[t4]];
          for (let t5 = 0, e4 = r4.length; t5 < e4; t5++) {
            const e5 = r4[t5], s2 = Array.isArray(e5.value) ? e5.value : [e5.value];
            for (let t6 = 0, r5 = s2.length; t6 < r5; t6++) {
              const r6 = c(s2[t6]), a2 = n4 % i2, o2 = a2 % r6.boundary, l2 = a2 + o2;
              n4 += o2, 0 !== l2 && i2 - l2 < r6.storage && (n4 += i2 - l2), e5.__data = new Float32Array(r6.storage / Float32Array.BYTES_PER_ELEMENT), e5.__offset = n4, n4 += r6.storage;
            }
          }
        }
        const r2 = n4 % i2;
        r2 > 0 && (n4 += i2 - r2);
        t3.__size = n4, t3.__cache = {};
      })(n3), d2 = (function(e3) {
        const n4 = (function() {
          for (let t3 = 0; t3 < o; t3++) if (-1 === a.indexOf(t3)) return a.push(t3), t3;
          return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
        })();
        e3.__bindingPointIndex = n4;
        const i2 = t2.createBuffer(), r2 = e3.__size, s2 = e3.usage;
        return t2.bindBuffer(t2.UNIFORM_BUFFER, i2), t2.bufferData(t2.UNIFORM_BUFFER, r2, s2), t2.bindBuffer(t2.UNIFORM_BUFFER, null), t2.bindBufferBase(t2.UNIFORM_BUFFER, n4, i2), i2;
      })(n3), r[n3.id] = d2, n3.addEventListener("dispose", h));
      const p2 = u2.program;
      i.updateUBOMapping(n3, p2);
      const m = e2.render.frame;
      s[n3.id] !== m && (!(function(e3) {
        const n4 = r[e3.id], i2 = e3.uniforms, s2 = e3.__cache;
        t2.bindBuffer(t2.UNIFORM_BUFFER, n4);
        for (let e4 = 0, n5 = i2.length; e4 < n5; e4++) {
          const n6 = Array.isArray(i2[e4]) ? i2[e4] : [i2[e4]];
          for (let i3 = 0, r2 = n6.length; i3 < r2; i3++) {
            const r3 = n6[i3];
            if (true === l(r3, e4, i3, s2)) {
              const e5 = r3.__offset, n7 = Array.isArray(r3.value) ? r3.value : [r3.value];
              let i4 = 0;
              for (let s3 = 0; s3 < n7.length; s3++) {
                const a2 = n7[s3], o2 = c(a2);
                "number" == typeof a2 || "boolean" == typeof a2 ? (r3.__data[0] = a2, t2.bufferSubData(t2.UNIFORM_BUFFER, e5 + i4, r3.__data)) : a2.isMatrix3 ? (r3.__data[0] = a2.elements[0], r3.__data[1] = a2.elements[1], r3.__data[2] = a2.elements[2], r3.__data[3] = 0, r3.__data[4] = a2.elements[3], r3.__data[5] = a2.elements[4], r3.__data[6] = a2.elements[5], r3.__data[7] = 0, r3.__data[8] = a2.elements[6], r3.__data[9] = a2.elements[7], r3.__data[10] = a2.elements[8], r3.__data[11] = 0) : (a2.toArray(r3.__data, i4), i4 += o2.storage / Float32Array.BYTES_PER_ELEMENT);
              }
              t2.bufferSubData(t2.UNIFORM_BUFFER, e5, r3.__data);
            }
          }
        }
        t2.bindBuffer(t2.UNIFORM_BUFFER, null);
      })(n3), s[n3.id] = m);
    }, dispose: function() {
      for (const e3 in r) t2.deleteBuffer(r[e3]);
      a = [], r = {}, s = {};
    } };
  }
  var ec = class {
    constructor(e2 = {}) {
      const { canvas: n2 = ii(), context: i = null, depth: r = true, stencil: s = false, alpha: a = false, antialias: o = false, premultipliedAlpha: l = true, preserveDrawingBuffer: c = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: u2 = false, reverseDepthBuffer: d2 = false } = e2;
      let p2;
      if (this.isWebGLRenderer = true, null !== i) {
        if ("undefined" != typeof WebGLRenderingContext && i instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
        p2 = i.getContextAttributes().alpha;
      } else p2 = a;
      const m = new Uint32Array(4), f = new Int32Array(4);
      let g2 = null, v = null;
      const _ = [], x = [];
      this.domElement = n2, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this._outputColorSpace = Je, this.toneMapping = 0, this.toneMappingExposure = 1;
      const y2 = this;
      let M3 = false, S3 = 0, b = 0, T = null, w2 = -1, E2 = null;
      const A2 = new Mi(), R2 = new Mi();
      let C3 = null;
      const I2 = new Kr(0);
      let P2 = 0, L2 = n2.width, U2 = n2.height, D2 = 1, N2 = null, O2 = null;
      const F2 = new Mi(0, 0, L2, U2), B3 = new Mi(0, 0, L2, U2);
      let z2 = false;
      const k2 = new oa();
      let V2 = false, H2 = false;
      const G2 = new sr(), W2 = new sr(), X2 = new Ci(), j2 = new Mi(), q2 = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true };
      let Y = false;
      function Z() {
        return null === T ? D2 : 1;
      }
      let J, K, $2, Q, tt, et, nt, it, rt, st, at, ot2, lt2, ct2, ht2, ut2, dt2, pt2, mt2, ft2, gt2, vt2, _t, xt2, yt = i;
      function Mt2(t2, e3) {
        return n2.getContext(t2, e3);
      }
      try {
        const e3 = { alpha: true, depth: r, stencil: s, antialias: o, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: h, failIfMajorPerformanceCaveat: u2 };
        if ("setAttribute" in n2 && n2.setAttribute("data-engine", `three.js r${t}`), n2.addEventListener("webglcontextlost", wt, false), n2.addEventListener("webglcontextrestored", At2, false), n2.addEventListener("webglcontextcreationerror", Rt2, false), null === yt) {
          const t2 = "webgl2";
          if (yt = Mt2(t2, e3), null === yt) throw Mt2(t2) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
        }
      } catch (t2) {
        throw console.error("THREE.WebGLRenderer: " + t2.message), t2;
      }
      function St2() {
        J = new Ha(yt), J.init(), vt2 = new Wl(yt, J), K = new ya(yt, J, e2, vt2), $2 = new kl(yt, J), K.reverseDepthBuffer && d2 && $2.buffers.depth.setReversed(true), Q = new Xa(yt), tt = new wl(), et = new Gl(yt, J, $2, tt, K, vt2, Q), nt = new Sa(y2), it = new Va(y2), rt = new ca(yt), _t = new _a(yt, rt), st = new Ga(yt, rt, Q, _t), at = new qa(yt, st, rt, Q), mt2 = new ja(yt, K, et), ut2 = new Ma(tt), ot2 = new Tl(y2, nt, it, J, K, _t, ut2), lt2 = new Ql(y2, tt), ct2 = new Cl(), ht2 = new Nl(J), pt2 = new va(y2, nt, it, $2, at, p2, l), dt2 = new Bl(y2, at, K), xt2 = new tc(yt, Q, K, $2), ft2 = new xa(yt, J, Q), gt2 = new Wa(yt, J, Q), Q.programs = ot2.programs, y2.capabilities = K, y2.extensions = J, y2.properties = tt, y2.renderLists = ct2, y2.shadowMap = dt2, y2.state = $2, y2.info = Q;
      }
      St2();
      const bt = new Jl(y2, yt);
      function wt(t2) {
        t2.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), M3 = true;
      }
      function At2() {
        console.log("THREE.WebGLRenderer: Context Restored."), M3 = false;
        const t2 = Q.autoReset, e3 = dt2.enabled, n3 = dt2.autoUpdate, i2 = dt2.needsUpdate, r2 = dt2.type;
        St2(), Q.autoReset = t2, dt2.enabled = e3, dt2.autoUpdate = n3, dt2.needsUpdate = i2, dt2.type = r2;
      }
      function Rt2(t2) {
        console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", t2.statusMessage);
      }
      function It2(t2) {
        const e3 = t2.target;
        e3.removeEventListener("dispose", It2), (function(t3) {
          (function(t4) {
            const e4 = tt.get(t4).programs;
            void 0 !== e4 && (e4.forEach((function(t5) {
              ot2.releaseProgram(t5);
            })), t4.isShaderMaterial && ot2.releaseShaderCache(t4));
          })(t3), tt.remove(t3);
        })(e3);
      }
      function Lt2(t2, e3, n3) {
        true === t2.transparent && 2 === t2.side && false === t2.forceSinglePass ? (t2.side = 1, t2.needsUpdate = true, qt2(t2, e3, n3), t2.side = 0, t2.needsUpdate = true, qt2(t2, e3, n3), t2.side = 2) : qt2(t2, e3, n3);
      }
      this.xr = bt, this.getContext = function() {
        return yt;
      }, this.getContextAttributes = function() {
        return yt.getContextAttributes();
      }, this.forceContextLoss = function() {
        const t2 = J.get("WEBGL_lose_context");
        t2 && t2.loseContext();
      }, this.forceContextRestore = function() {
        const t2 = J.get("WEBGL_lose_context");
        t2 && t2.restoreContext();
      }, this.getPixelRatio = function() {
        return D2;
      }, this.setPixelRatio = function(t2) {
        void 0 !== t2 && (D2 = t2, this.setSize(L2, U2, false));
      }, this.getSize = function(t2) {
        return t2.set(L2, U2);
      }, this.setSize = function(t2, e3, i2 = true) {
        bt.isPresenting ? console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.") : (L2 = t2, U2 = e3, n2.width = Math.floor(t2 * D2), n2.height = Math.floor(e3 * D2), true === i2 && (n2.style.width = t2 + "px", n2.style.height = e3 + "px"), this.setViewport(0, 0, t2, e3));
      }, this.getDrawingBufferSize = function(t2) {
        return t2.set(L2 * D2, U2 * D2).floor();
      }, this.setDrawingBufferSize = function(t2, e3, i2) {
        L2 = t2, U2 = e3, D2 = i2, n2.width = Math.floor(t2 * i2), n2.height = Math.floor(e3 * i2), this.setViewport(0, 0, t2, e3);
      }, this.getCurrentViewport = function(t2) {
        return t2.copy(A2);
      }, this.getViewport = function(t2) {
        return t2.copy(F2);
      }, this.setViewport = function(t2, e3, n3, i2) {
        t2.isVector4 ? F2.set(t2.x, t2.y, t2.z, t2.w) : F2.set(t2, e3, n3, i2), $2.viewport(A2.copy(F2).multiplyScalar(D2).round());
      }, this.getScissor = function(t2) {
        return t2.copy(B3);
      }, this.setScissor = function(t2, e3, n3, i2) {
        t2.isVector4 ? B3.set(t2.x, t2.y, t2.z, t2.w) : B3.set(t2, e3, n3, i2), $2.scissor(R2.copy(B3).multiplyScalar(D2).round());
      }, this.getScissorTest = function() {
        return z2;
      }, this.setScissorTest = function(t2) {
        $2.setScissorTest(z2 = t2);
      }, this.setOpaqueSort = function(t2) {
        N2 = t2;
      }, this.setTransparentSort = function(t2) {
        O2 = t2;
      }, this.getClearColor = function(t2) {
        return t2.copy(pt2.getClearColor());
      }, this.setClearColor = function() {
        pt2.setClearColor.apply(pt2, arguments);
      }, this.getClearAlpha = function() {
        return pt2.getClearAlpha();
      }, this.setClearAlpha = function() {
        pt2.setClearAlpha.apply(pt2, arguments);
      }, this.clear = function(t2 = true, e3 = true, n3 = true) {
        let i2 = 0;
        if (t2) {
          let t3 = false;
          if (null !== T) {
            const e4 = T.texture.format;
            t3 = e4 === Jt || e4 === Yt || e4 === jt;
          }
          if (t3) {
            const t4 = T.texture.type, e4 = t4 === Et || t4 === Pt || t4 === Ct || t4 === Ot || t4 === Dt || t4 === Nt, n4 = pt2.getClearColor(), i3 = pt2.getClearAlpha(), r2 = n4.r, s2 = n4.g, a2 = n4.b;
            e4 ? (m[0] = r2, m[1] = s2, m[2] = a2, m[3] = i3, yt.clearBufferuiv(yt.COLOR, 0, m)) : (f[0] = r2, f[1] = s2, f[2] = a2, f[3] = i3, yt.clearBufferiv(yt.COLOR, 0, f));
          } else i2 |= yt.COLOR_BUFFER_BIT;
        }
        e3 && (i2 |= yt.DEPTH_BUFFER_BIT), n3 && (i2 |= yt.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), yt.clear(i2);
      }, this.clearColor = function() {
        this.clear(true, false, false);
      }, this.clearDepth = function() {
        this.clear(false, true, false);
      }, this.clearStencil = function() {
        this.clear(false, false, true);
      }, this.dispose = function() {
        n2.removeEventListener("webglcontextlost", wt, false), n2.removeEventListener("webglcontextrestored", At2, false), n2.removeEventListener("webglcontextcreationerror", Rt2, false), ct2.dispose(), ht2.dispose(), tt.dispose(), nt.dispose(), it.dispose(), at.dispose(), _t.dispose(), xt2.dispose(), ot2.dispose(), bt.dispose(), bt.removeEventListener("sessionstart", Bt2), bt.removeEventListener("sessionend", zt2), kt2.stop();
      }, this.renderBufferDirect = function(t2, e3, n3, i2, r2, s2) {
        null === e3 && (e3 = q2);
        const a2 = r2.isMesh && r2.matrixWorld.determinant() < 0, o2 = (function(t3, e4, n4, i3, r3) {
          true !== e4.isScene && (e4 = q2);
          et.resetTextureUnits();
          const s3 = e4.fog, a3 = i3.isMeshStandardMaterial ? e4.environment : null, o3 = null === T ? y2.outputColorSpace : true === T.isXRRenderTarget ? T.texture.colorSpace : Ke, l3 = (i3.isMeshStandardMaterial ? it : nt).get(i3.envMap || a3), c3 = true === i3.vertexColors && !!n4.attributes.color && 4 === n4.attributes.color.itemSize, h3 = !!n4.attributes.tangent && (!!i3.normalMap || i3.anisotropy > 0), u4 = !!n4.morphAttributes.position, d4 = !!n4.morphAttributes.normal, p4 = !!n4.morphAttributes.color;
          let m3 = 0;
          i3.toneMapped && (null !== T && true !== T.isXRRenderTarget || (m3 = y2.toneMapping));
          const f3 = n4.morphAttributes.position || n4.morphAttributes.normal || n4.morphAttributes.color, g4 = void 0 !== f3 ? f3.length : 0, _2 = tt.get(i3), x2 = v.state.lights;
          if (true === V2 && (true === H2 || t3 !== E2)) {
            const e5 = t3 === E2 && i3.id === w2;
            ut2.setState(i3, t3, e5);
          }
          let M4 = false;
          i3.version === _2.__version ? _2.needsLights && _2.lightsStateVersion !== x2.state.version || _2.outputColorSpace !== o3 || r3.isBatchedMesh && false === _2.batching ? M4 = true : r3.isBatchedMesh || true !== _2.batching ? r3.isBatchedMesh && true === _2.batchingColor && null === r3.colorTexture || r3.isBatchedMesh && false === _2.batchingColor && null !== r3.colorTexture || r3.isInstancedMesh && false === _2.instancing ? M4 = true : r3.isInstancedMesh || true !== _2.instancing ? r3.isSkinnedMesh && false === _2.skinning ? M4 = true : r3.isSkinnedMesh || true !== _2.skinning ? r3.isInstancedMesh && true === _2.instancingColor && null === r3.instanceColor || r3.isInstancedMesh && false === _2.instancingColor && null !== r3.instanceColor || r3.isInstancedMesh && true === _2.instancingMorph && null === r3.morphTexture || r3.isInstancedMesh && false === _2.instancingMorph && null !== r3.morphTexture || _2.envMap !== l3 || true === i3.fog && _2.fog !== s3 ? M4 = true : void 0 === _2.numClippingPlanes || _2.numClippingPlanes === ut2.numPlanes && _2.numIntersection === ut2.numIntersection ? (_2.vertexAlphas !== c3 || _2.vertexTangents !== h3 || _2.morphTargets !== u4 || _2.morphNormals !== d4 || _2.morphColors !== p4 || _2.toneMapping !== m3 || _2.morphTargetsCount !== g4) && (M4 = true) : M4 = true : M4 = true : M4 = true : M4 = true : (M4 = true, _2.__version = i3.version);
          let S4 = _2.currentProgram;
          true === M4 && (S4 = qt2(i3, e4, r3));
          let b2 = false, A3 = false, R3 = false;
          const C4 = S4.getUniforms(), I3 = _2.uniforms;
          $2.useProgram(S4.program) && (b2 = true, A3 = true, R3 = true);
          i3.id !== w2 && (w2 = i3.id, A3 = true);
          if (b2 || E2 !== t3) {
            $2.buffers.depth.getReversed() ? (G2.copy(t3.projectionMatrix), (function(t4) {
              const e6 = t4.elements;
              e6[2] = 0.5 * e6[2] + 0.5 * e6[3], e6[6] = 0.5 * e6[6] + 0.5 * e6[7], e6[10] = 0.5 * e6[10] + 0.5 * e6[11], e6[14] = 0.5 * e6[14] + 0.5 * e6[15];
            })(G2), (function(t4) {
              const e6 = t4.elements;
              -1 === e6[11] ? (e6[10] = -e6[10] - 1, e6[14] = -e6[14]) : (e6[10] = -e6[10], e6[14] = 1 - e6[14]);
            })(G2), C4.setValue(yt, "projectionMatrix", G2)) : C4.setValue(yt, "projectionMatrix", t3.projectionMatrix), C4.setValue(yt, "viewMatrix", t3.matrixWorldInverse);
            const e5 = C4.map.cameraPosition;
            void 0 !== e5 && e5.setValue(yt, X2.setFromMatrixPosition(t3.matrixWorld)), K.logarithmicDepthBuffer && C4.setValue(yt, "logDepthBufFC", 2 / (Math.log(t3.far + 1) / Math.LN2)), (i3.isMeshPhongMaterial || i3.isMeshToonMaterial || i3.isMeshLambertMaterial || i3.isMeshBasicMaterial || i3.isMeshStandardMaterial || i3.isShaderMaterial) && C4.setValue(yt, "isOrthographic", true === t3.isOrthographicCamera), E2 !== t3 && (E2 = t3, A3 = true, R3 = true);
          }
          if (r3.isSkinnedMesh) {
            C4.setOptional(yt, r3, "bindMatrix"), C4.setOptional(yt, r3, "bindMatrixInverse");
            const t4 = r3.skeleton;
            t4 && (null === t4.boneTexture && t4.computeBoneTexture(), C4.setValue(yt, "boneTexture", t4.boneTexture, et));
          }
          r3.isBatchedMesh && (C4.setOptional(yt, r3, "batchingTexture"), C4.setValue(yt, "batchingTexture", r3._matricesTexture, et), C4.setOptional(yt, r3, "batchingIdTexture"), C4.setValue(yt, "batchingIdTexture", r3._indirectTexture, et), C4.setOptional(yt, r3, "batchingColorTexture"), null !== r3._colorsTexture && C4.setValue(yt, "batchingColorTexture", r3._colorsTexture, et));
          const P3 = n4.morphAttributes;
          void 0 === P3.position && void 0 === P3.normal && void 0 === P3.color || mt2.update(r3, n4, S4);
          (A3 || _2.receiveShadow !== r3.receiveShadow) && (_2.receiveShadow = r3.receiveShadow, C4.setValue(yt, "receiveShadow", r3.receiveShadow));
          i3.isMeshGouraudMaterial && null !== i3.envMap && (I3.envMap.value = l3, I3.flipEnvMap.value = l3.isCubeTexture && false === l3.isRenderTargetTexture ? -1 : 1);
          i3.isMeshStandardMaterial && null === i3.envMap && null !== e4.environment && (I3.envMapIntensity.value = e4.environmentIntensity);
          A3 && (C4.setValue(yt, "toneMappingExposure", y2.toneMappingExposure), _2.needsLights && (N3 = R3, (L3 = I3).ambientLightColor.needsUpdate = N3, L3.lightProbe.needsUpdate = N3, L3.directionalLights.needsUpdate = N3, L3.directionalLightShadows.needsUpdate = N3, L3.pointLights.needsUpdate = N3, L3.pointLightShadows.needsUpdate = N3, L3.spotLights.needsUpdate = N3, L3.spotLightShadows.needsUpdate = N3, L3.rectAreaLights.needsUpdate = N3, L3.hemisphereLights.needsUpdate = N3), s3 && true === i3.fog && lt2.refreshFogUniforms(I3, s3), lt2.refreshMaterialUniforms(I3, i3, D2, U2, v.state.transmissionRenderTarget[t3.id]), tl.upload(yt, Zt(_2), I3, et));
          var L3, N3;
          i3.isShaderMaterial && true === i3.uniformsNeedUpdate && (tl.upload(yt, Zt(_2), I3, et), i3.uniformsNeedUpdate = false);
          i3.isSpriteMaterial && C4.setValue(yt, "center", r3.center);
          if (C4.setValue(yt, "modelViewMatrix", r3.modelViewMatrix), C4.setValue(yt, "normalMatrix", r3.normalMatrix), C4.setValue(yt, "modelMatrix", r3.matrixWorld), i3.isShaderMaterial || i3.isRawShaderMaterial) {
            const t4 = i3.uniformsGroups;
            for (let e5 = 0, n5 = t4.length; e5 < n5; e5++) {
              const n6 = t4[e5];
              xt2.update(n6, S4), xt2.bind(n6, S4);
            }
          }
          return S4;
        })(t2, e3, n3, i2, r2);
        $2.setMaterial(i2, a2);
        let l2 = n3.index, c2 = 1;
        if (true === i2.wireframe) {
          if (l2 = st.getWireframeAttribute(n3), void 0 === l2) return;
          c2 = 2;
        }
        const h2 = n3.drawRange, u3 = n3.attributes.position;
        let d3 = h2.start * c2, p3 = (h2.start + h2.count) * c2;
        null !== s2 && (d3 = Math.max(d3, s2.start * c2), p3 = Math.min(p3, (s2.start + s2.count) * c2)), null !== l2 ? (d3 = Math.max(d3, 0), p3 = Math.min(p3, l2.count)) : null != u3 && (d3 = Math.max(d3, 0), p3 = Math.min(p3, u3.count));
        const m2 = p3 - d3;
        if (m2 < 0 || m2 === 1 / 0) return;
        let f2;
        _t.setup(r2, i2, o2, n3, l2);
        let g3 = ft2;
        if (null !== l2 && (f2 = rt.get(l2), g3 = gt2, g3.setIndex(f2)), r2.isMesh) true === i2.wireframe ? ($2.setLineWidth(i2.wireframeLinewidth * Z()), g3.setMode(yt.LINES)) : g3.setMode(yt.TRIANGLES);
        else if (r2.isLine) {
          let t3 = i2.linewidth;
          void 0 === t3 && (t3 = 1), $2.setLineWidth(t3 * Z()), r2.isLineSegments ? g3.setMode(yt.LINES) : r2.isLineLoop ? g3.setMode(yt.LINE_LOOP) : g3.setMode(yt.LINE_STRIP);
        } else r2.isPoints ? g3.setMode(yt.POINTS) : r2.isSprite && g3.setMode(yt.TRIANGLES);
        if (r2.isBatchedMesh) if (null !== r2._multiDrawInstances) g3.renderMultiDrawInstances(r2._multiDrawStarts, r2._multiDrawCounts, r2._multiDrawCount, r2._multiDrawInstances);
        else if (J.get("WEBGL_multi_draw")) g3.renderMultiDraw(r2._multiDrawStarts, r2._multiDrawCounts, r2._multiDrawCount);
        else {
          const t3 = r2._multiDrawStarts, e4 = r2._multiDrawCounts, n4 = r2._multiDrawCount, s3 = l2 ? rt.get(l2).bytesPerElement : 1, a3 = tt.get(i2).currentProgram.getUniforms();
          for (let i3 = 0; i3 < n4; i3++) a3.setValue(yt, "_gl_DrawID", i3), g3.render(t3[i3] / s3, e4[i3]);
        }
        else if (r2.isInstancedMesh) g3.renderInstances(d3, m2, r2.count);
        else if (n3.isInstancedBufferGeometry) {
          const t3 = void 0 !== n3._maxInstanceCount ? n3._maxInstanceCount : 1 / 0, e4 = Math.min(n3.instanceCount, t3);
          g3.renderInstances(d3, m2, e4);
        } else g3.render(d3, m2);
      }, this.compile = function(t2, e3, n3 = null) {
        null === n3 && (n3 = t2), v = ht2.get(n3), v.init(e3), x.push(v), n3.traverseVisible((function(t3) {
          t3.isLight && t3.layers.test(e3.layers) && (v.pushLight(t3), t3.castShadow && v.pushShadow(t3));
        })), t2 !== n3 && t2.traverseVisible((function(t3) {
          t3.isLight && t3.layers.test(e3.layers) && (v.pushLight(t3), t3.castShadow && v.pushShadow(t3));
        })), v.setupLights();
        const i2 = /* @__PURE__ */ new Set();
        return t2.traverse((function(t3) {
          if (!(t3.isMesh || t3.isPoints || t3.isLine || t3.isSprite)) return;
          const e4 = t3.material;
          if (e4) if (Array.isArray(e4)) for (let r2 = 0; r2 < e4.length; r2++) {
            const s2 = e4[r2];
            Lt2(s2, n3, t3), i2.add(s2);
          }
          else Lt2(e4, n3, t3), i2.add(e4);
        })), x.pop(), v = null, i2;
      }, this.compileAsync = function(t2, e3, n3 = null) {
        const i2 = this.compile(t2, e3, n3);
        return new Promise(((e4) => {
          function n4() {
            i2.forEach((function(t3) {
              tt.get(t3).currentProgram.isReady() && i2.delete(t3);
            })), 0 !== i2.size ? setTimeout(n4, 10) : e4(t2);
          }
          null !== J.get("KHR_parallel_shader_compile") ? n4() : setTimeout(n4, 10);
        }));
      };
      let Ft2 = null;
      function Bt2() {
        kt2.stop();
      }
      function zt2() {
        kt2.start();
      }
      const kt2 = new la();
      function Vt2(t2, e3, n3, i2) {
        if (false === t2.visible) return;
        if (t2.layers.test(e3.layers)) {
          if (t2.isGroup) n3 = t2.renderOrder;
          else if (t2.isLOD) true === t2.autoUpdate && t2.update(e3);
          else if (t2.isLight) v.pushLight(t2), t2.castShadow && v.pushShadow(t2);
          else if (t2.isSprite) {
            if (!t2.frustumCulled || k2.intersectsSprite(t2)) {
              i2 && j2.setFromMatrixPosition(t2.matrixWorld).applyMatrix4(W2);
              const e4 = at.update(t2), r3 = t2.material;
              r3.visible && g2.push(t2, e4, r3, n3, j2.z, null);
            }
          } else if ((t2.isMesh || t2.isLine || t2.isPoints) && (!t2.frustumCulled || k2.intersectsObject(t2))) {
            const e4 = at.update(t2), r3 = t2.material;
            if (i2 && (void 0 !== t2.boundingSphere ? (null === t2.boundingSphere && t2.computeBoundingSphere(), j2.copy(t2.boundingSphere.center)) : (null === e4.boundingSphere && e4.computeBoundingSphere(), j2.copy(e4.boundingSphere.center)), j2.applyMatrix4(t2.matrixWorld).applyMatrix4(W2)), Array.isArray(r3)) {
              const i3 = e4.groups;
              for (let s2 = 0, a2 = i3.length; s2 < a2; s2++) {
                const a3 = i3[s2], o2 = r3[a3.materialIndex];
                o2 && o2.visible && g2.push(t2, e4, o2, n3, j2.z, a3);
              }
            } else r3.visible && g2.push(t2, e4, r3, n3, j2.z, null);
          }
        }
        const r2 = t2.children;
        for (let t3 = 0, s2 = r2.length; t3 < s2; t3++) Vt2(r2[t3], e3, n3, i2);
      }
      function Ht2(t2, e3, n3, i2) {
        const r2 = t2.opaque, s2 = t2.transmissive, a2 = t2.transparent;
        v.setupLightsView(n3), true === V2 && ut2.setGlobalState(y2.clippingPlanes, n3), i2 && $2.viewport(A2.copy(i2)), r2.length > 0 && Wt2(r2, e3, n3), s2.length > 0 && Wt2(s2, e3, n3), a2.length > 0 && Wt2(a2, e3, n3), $2.buffers.depth.setTest(true), $2.buffers.depth.setMask(true), $2.buffers.color.setMask(true), $2.setPolygonOffset(false);
      }
      function Gt2(t2, e3, n3, i2) {
        if (null !== (true === n3.isScene ? n3.overrideMaterial : null)) return;
        void 0 === v.state.transmissionRenderTarget[i2.id] && (v.state.transmissionRenderTarget[i2.id] = new bi(1, 1, { generateMipmaps: true, type: J.has("EXT_color_buffer_half_float") || J.has("EXT_color_buffer_float") ? Ut : Et, minFilter: Tt, samples: 4, stencilBuffer: s, resolveDepthBuffer: false, resolveStencilBuffer: false, colorSpace: ai.workingColorSpace }));
        const r2 = v.state.transmissionRenderTarget[i2.id], a2 = i2.viewport || A2;
        r2.setSize(a2.z, a2.w);
        const o2 = y2.getRenderTarget();
        y2.setRenderTarget(r2), y2.getClearColor(I2), P2 = y2.getClearAlpha(), P2 < 1 && y2.setClearColor(16777215, 0.5), y2.clear(), Y && pt2.render(n3);
        const l2 = y2.toneMapping;
        y2.toneMapping = 0;
        const c2 = i2.viewport;
        if (void 0 !== i2.viewport && (i2.viewport = void 0), v.setupLightsView(i2), true === V2 && ut2.setGlobalState(y2.clippingPlanes, i2), Wt2(t2, n3, i2), et.updateMultisampleRenderTarget(r2), et.updateRenderTargetMipmap(r2), false === J.has("WEBGL_multisampled_render_to_texture")) {
          let t3 = false;
          for (let r3 = 0, s2 = e3.length; r3 < s2; r3++) {
            const s3 = e3[r3], a3 = s3.object, o3 = s3.geometry, l3 = s3.material, c3 = s3.group;
            if (2 === l3.side && a3.layers.test(i2.layers)) {
              const e4 = l3.side;
              l3.side = 1, l3.needsUpdate = true, Xt2(a3, n3, i2, o3, l3, c3), l3.side = e4, l3.needsUpdate = true, t3 = true;
            }
          }
          true === t3 && (et.updateMultisampleRenderTarget(r2), et.updateRenderTargetMipmap(r2));
        }
        y2.setRenderTarget(o2), y2.setClearColor(I2, P2), void 0 !== c2 && (i2.viewport = c2), y2.toneMapping = l2;
      }
      function Wt2(t2, e3, n3) {
        const i2 = true === e3.isScene ? e3.overrideMaterial : null;
        for (let r2 = 0, s2 = t2.length; r2 < s2; r2++) {
          const s3 = t2[r2], a2 = s3.object, o2 = s3.geometry, l2 = null === i2 ? s3.material : i2, c2 = s3.group;
          a2.layers.test(n3.layers) && Xt2(a2, e3, n3, o2, l2, c2);
        }
      }
      function Xt2(t2, e3, n3, i2, r2, s2) {
        t2.onBeforeRender(y2, e3, n3, i2, r2, s2), t2.modelViewMatrix.multiplyMatrices(n3.matrixWorldInverse, t2.matrixWorld), t2.normalMatrix.getNormalMatrix(t2.modelViewMatrix), r2.onBeforeRender(y2, e3, n3, i2, t2, s2), true === r2.transparent && 2 === r2.side && false === r2.forceSinglePass ? (r2.side = 1, r2.needsUpdate = true, y2.renderBufferDirect(n3, e3, i2, r2, t2, s2), r2.side = 0, r2.needsUpdate = true, y2.renderBufferDirect(n3, e3, i2, r2, t2, s2), r2.side = 2) : y2.renderBufferDirect(n3, e3, i2, r2, t2, s2), t2.onAfterRender(y2, e3, n3, i2, r2, s2);
      }
      function qt2(t2, e3, n3) {
        true !== e3.isScene && (e3 = q2);
        const i2 = tt.get(t2), r2 = v.state.lights, s2 = v.state.shadowsArray, a2 = r2.state.version, o2 = ot2.getParameters(t2, r2.state, s2, e3, n3), l2 = ot2.getProgramCacheKey(o2);
        let c2 = i2.programs;
        i2.environment = t2.isMeshStandardMaterial ? e3.environment : null, i2.fog = e3.fog, i2.envMap = (t2.isMeshStandardMaterial ? it : nt).get(t2.envMap || i2.environment), i2.envMapRotation = null !== i2.environment && null === t2.envMap ? e3.environmentRotation : t2.envMapRotation, void 0 === c2 && (t2.addEventListener("dispose", It2), c2 = /* @__PURE__ */ new Map(), i2.programs = c2);
        let h2 = c2.get(l2);
        if (void 0 !== h2) {
          if (i2.currentProgram === h2 && i2.lightsStateVersion === a2) return Kt2(t2, o2), h2;
        } else o2.uniforms = ot2.getUniforms(t2), t2.onBeforeCompile(o2, y2), h2 = ot2.acquireProgram(o2, l2), c2.set(l2, h2), i2.uniforms = o2.uniforms;
        const u3 = i2.uniforms;
        return (t2.isShaderMaterial || t2.isRawShaderMaterial) && true !== t2.clipping || (u3.clippingPlanes = ut2.uniform), Kt2(t2, o2), i2.needsLights = (function(t3) {
          return t3.isMeshLambertMaterial || t3.isMeshToonMaterial || t3.isMeshPhongMaterial || t3.isMeshStandardMaterial || t3.isShadowMaterial || t3.isShaderMaterial && true === t3.lights;
        })(t2), i2.lightsStateVersion = a2, i2.needsLights && (u3.ambientLightColor.value = r2.state.ambient, u3.lightProbe.value = r2.state.probe, u3.directionalLights.value = r2.state.directional, u3.directionalLightShadows.value = r2.state.directionalShadow, u3.spotLights.value = r2.state.spot, u3.spotLightShadows.value = r2.state.spotShadow, u3.rectAreaLights.value = r2.state.rectArea, u3.ltc_1.value = r2.state.rectAreaLTC1, u3.ltc_2.value = r2.state.rectAreaLTC2, u3.pointLights.value = r2.state.point, u3.pointLightShadows.value = r2.state.pointShadow, u3.hemisphereLights.value = r2.state.hemi, u3.directionalShadowMap.value = r2.state.directionalShadowMap, u3.directionalShadowMatrix.value = r2.state.directionalShadowMatrix, u3.spotShadowMap.value = r2.state.spotShadowMap, u3.spotLightMatrix.value = r2.state.spotLightMatrix, u3.spotLightMap.value = r2.state.spotLightMap, u3.pointShadowMap.value = r2.state.pointShadowMap, u3.pointShadowMatrix.value = r2.state.pointShadowMatrix), i2.currentProgram = h2, i2.uniformsList = null, h2;
      }
      function Zt(t2) {
        if (null === t2.uniformsList) {
          const e3 = t2.currentProgram.getUniforms();
          t2.uniformsList = tl.seqWithValue(e3.seq, t2.uniforms);
        }
        return t2.uniformsList;
      }
      function Kt2(t2, e3) {
        const n3 = tt.get(t2);
        n3.outputColorSpace = e3.outputColorSpace, n3.batching = e3.batching, n3.batchingColor = e3.batchingColor, n3.instancing = e3.instancing, n3.instancingColor = e3.instancingColor, n3.instancingMorph = e3.instancingMorph, n3.skinning = e3.skinning, n3.morphTargets = e3.morphTargets, n3.morphNormals = e3.morphNormals, n3.morphColors = e3.morphColors, n3.morphTargetsCount = e3.morphTargetsCount, n3.numClippingPlanes = e3.numClippingPlanes, n3.numIntersection = e3.numClipIntersection, n3.vertexAlphas = e3.vertexAlphas, n3.vertexTangents = e3.vertexTangents, n3.toneMapping = e3.toneMapping;
      }
      kt2.setAnimationLoop((function(t2) {
        Ft2 && Ft2(t2);
      })), "undefined" != typeof self && kt2.setContext(self), this.setAnimationLoop = function(t2) {
        Ft2 = t2, bt.setAnimationLoop(t2), null === t2 ? kt2.stop() : kt2.start();
      }, bt.addEventListener("sessionstart", Bt2), bt.addEventListener("sessionend", zt2), this.render = function(t2, e3) {
        if (void 0 !== e3 && true !== e3.isCamera) return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        if (true === M3) return;
        if (true === t2.matrixWorldAutoUpdate && t2.updateMatrixWorld(), null === e3.parent && true === e3.matrixWorldAutoUpdate && e3.updateMatrixWorld(), true === bt.enabled && true === bt.isPresenting && (true === bt.cameraAutoUpdate && bt.updateCamera(e3), e3 = bt.getCamera()), true === t2.isScene && t2.onBeforeRender(y2, t2, e3, T), v = ht2.get(t2, x.length), v.init(e3), x.push(v), W2.multiplyMatrices(e3.projectionMatrix, e3.matrixWorldInverse), k2.setFromProjectionMatrix(W2), H2 = this.localClippingEnabled, V2 = ut2.init(this.clippingPlanes, H2), g2 = ct2.get(t2, _.length), g2.init(), _.push(g2), true === bt.enabled && true === bt.isPresenting) {
          const t3 = y2.xr.getDepthSensingMesh();
          null !== t3 && Vt2(t3, e3, -1 / 0, y2.sortObjects);
        }
        Vt2(t2, e3, 0, y2.sortObjects), g2.finish(), true === y2.sortObjects && g2.sort(N2, O2), Y = false === bt.enabled || false === bt.isPresenting || false === bt.hasDepthSensing(), Y && pt2.addToRenderList(g2, t2), this.info.render.frame++, true === V2 && ut2.beginShadows();
        const n3 = v.state.shadowsArray;
        dt2.render(n3, t2, e3), true === V2 && ut2.endShadows(), true === this.info.autoReset && this.info.reset();
        const i2 = g2.opaque, r2 = g2.transmissive;
        if (v.setupLights(), e3.isArrayCamera) {
          const n4 = e3.cameras;
          if (r2.length > 0) for (let e4 = 0, s2 = n4.length; e4 < s2; e4++) {
            Gt2(i2, r2, t2, n4[e4]);
          }
          Y && pt2.render(t2);
          for (let e4 = 0, i3 = n4.length; e4 < i3; e4++) {
            const i4 = n4[e4];
            Ht2(g2, t2, i4, i4.viewport);
          }
        } else r2.length > 0 && Gt2(i2, r2, t2, e3), Y && pt2.render(t2), Ht2(g2, t2, e3);
        null !== T && (et.updateMultisampleRenderTarget(T), et.updateRenderTargetMipmap(T)), true === t2.isScene && t2.onAfterRender(y2, t2, e3), _t.resetDefaultState(), w2 = -1, E2 = null, x.pop(), x.length > 0 ? (v = x[x.length - 1], true === V2 && ut2.setGlobalState(y2.clippingPlanes, v.state.camera)) : v = null, _.pop(), g2 = _.length > 0 ? _[_.length - 1] : null;
      }, this.getActiveCubeFace = function() {
        return S3;
      }, this.getActiveMipmapLevel = function() {
        return b;
      }, this.getRenderTarget = function() {
        return T;
      }, this.setRenderTargetTextures = function(t2, e3, n3) {
        tt.get(t2.texture).__webglTexture = e3, tt.get(t2.depthTexture).__webglTexture = n3;
        const i2 = tt.get(t2);
        i2.__hasExternalTextures = true, i2.__autoAllocateDepthBuffer = void 0 === n3, i2.__autoAllocateDepthBuffer || true === J.has("WEBGL_multisampled_render_to_texture") && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), i2.__useRenderToTexture = false);
      }, this.setRenderTargetFramebuffer = function(t2, e3) {
        const n3 = tt.get(t2);
        n3.__webglFramebuffer = e3, n3.__useDefaultFramebuffer = void 0 === e3;
      }, this.setRenderTarget = function(t2, e3 = 0, n3 = 0) {
        T = t2, S3 = e3, b = n3;
        let i2 = true, r2 = null, s2 = false, a2 = false;
        if (t2) {
          const o2 = tt.get(t2);
          if (void 0 !== o2.__useDefaultFramebuffer) $2.bindFramebuffer(yt.FRAMEBUFFER, null), i2 = false;
          else if (void 0 === o2.__webglFramebuffer) et.setupRenderTarget(t2);
          else if (o2.__hasExternalTextures) et.rebindTextures(t2, tt.get(t2.texture).__webglTexture, tt.get(t2.depthTexture).__webglTexture);
          else if (t2.depthBuffer) {
            const e4 = t2.depthTexture;
            if (o2.__boundDepthTexture !== e4) {
              if (null !== e4 && tt.has(e4) && (t2.width !== e4.image.width || t2.height !== e4.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
              et.setupDepthRenderbuffer(t2);
            }
          }
          const l2 = t2.texture;
          (l2.isData3DTexture || l2.isDataArrayTexture || l2.isCompressedArrayTexture) && (a2 = true);
          const c2 = tt.get(t2).__webglFramebuffer;
          t2.isWebGLCubeRenderTarget ? (r2 = Array.isArray(c2[e3]) ? c2[e3][n3] : c2[e3], s2 = true) : r2 = t2.samples > 0 && false === et.useMultisampledRTT(t2) ? tt.get(t2).__webglMultisampledFramebuffer : Array.isArray(c2) ? c2[n3] : c2, A2.copy(t2.viewport), R2.copy(t2.scissor), C3 = t2.scissorTest;
        } else A2.copy(F2).multiplyScalar(D2).floor(), R2.copy(B3).multiplyScalar(D2).floor(), C3 = z2;
        if ($2.bindFramebuffer(yt.FRAMEBUFFER, r2) && i2 && $2.drawBuffers(t2, r2), $2.viewport(A2), $2.scissor(R2), $2.setScissorTest(C3), s2) {
          const i3 = tt.get(t2.texture);
          yt.framebufferTexture2D(yt.FRAMEBUFFER, yt.COLOR_ATTACHMENT0, yt.TEXTURE_CUBE_MAP_POSITIVE_X + e3, i3.__webglTexture, n3);
        } else if (a2) {
          const i3 = tt.get(t2.texture), r3 = e3 || 0;
          yt.framebufferTextureLayer(yt.FRAMEBUFFER, yt.COLOR_ATTACHMENT0, i3.__webglTexture, n3 || 0, r3);
        }
        w2 = -1;
      }, this.readRenderTargetPixels = function(t2, e3, n3, i2, r2, s2, a2) {
        if (!t2 || !t2.isWebGLRenderTarget) return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        let o2 = tt.get(t2).__webglFramebuffer;
        if (t2.isWebGLCubeRenderTarget && void 0 !== a2 && (o2 = o2[a2]), o2) {
          $2.bindFramebuffer(yt.FRAMEBUFFER, o2);
          try {
            const a3 = t2.texture, o3 = a3.format, l2 = a3.type;
            if (!K.textureFormatReadable(o3)) return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            if (!K.textureTypeReadable(l2)) return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            e3 >= 0 && e3 <= t2.width - i2 && n3 >= 0 && n3 <= t2.height - r2 && yt.readPixels(e3, n3, i2, r2, vt2.convert(o3), vt2.convert(l2), s2);
          } finally {
            const t3 = null !== T ? tt.get(T).__webglFramebuffer : null;
            $2.bindFramebuffer(yt.FRAMEBUFFER, t3);
          }
        }
      }, this.readRenderTargetPixelsAsync = async function(t2, e3, n3, i2, r2, s2, a2) {
        if (!t2 || !t2.isWebGLRenderTarget) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        let o2 = tt.get(t2).__webglFramebuffer;
        if (t2.isWebGLCubeRenderTarget && void 0 !== a2 && (o2 = o2[a2]), o2) {
          const a3 = t2.texture, l2 = a3.format, c2 = a3.type;
          if (!K.textureFormatReadable(l2)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
          if (!K.textureTypeReadable(c2)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
          if (e3 >= 0 && e3 <= t2.width - i2 && n3 >= 0 && n3 <= t2.height - r2) {
            $2.bindFramebuffer(yt.FRAMEBUFFER, o2);
            const t3 = yt.createBuffer();
            yt.bindBuffer(yt.PIXEL_PACK_BUFFER, t3), yt.bufferData(yt.PIXEL_PACK_BUFFER, s2.byteLength, yt.STREAM_READ), yt.readPixels(e3, n3, i2, r2, vt2.convert(l2), vt2.convert(c2), 0);
            const a4 = null !== T ? tt.get(T).__webglFramebuffer : null;
            $2.bindFramebuffer(yt.FRAMEBUFFER, a4);
            const h2 = yt.fenceSync(yt.SYNC_GPU_COMMANDS_COMPLETE, 0);
            return yt.flush(), await (function(t4, e4, n4) {
              return new Promise((function(i3, r3) {
                setTimeout((function s3() {
                  switch (t4.clientWaitSync(e4, t4.SYNC_FLUSH_COMMANDS_BIT, 0)) {
                    case t4.WAIT_FAILED:
                      r3();
                      break;
                    case t4.TIMEOUT_EXPIRED:
                      setTimeout(s3, n4);
                      break;
                    default:
                      i3();
                  }
                }), n4);
              }));
            })(yt, h2, 4), yt.bindBuffer(yt.PIXEL_PACK_BUFFER, t3), yt.getBufferSubData(yt.PIXEL_PACK_BUFFER, 0, s2), yt.deleteBuffer(t3), yt.deleteSync(h2), s2;
          }
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
        }
      }, this.copyFramebufferToTexture = function(t2, e3 = null, n3 = 0) {
        true !== t2.isTexture && (si("WebGLRenderer: copyFramebufferToTexture function signature has changed."), e3 = arguments[0] || null, t2 = arguments[1]);
        const i2 = Math.pow(2, -n3), r2 = Math.floor(t2.image.width * i2), s2 = Math.floor(t2.image.height * i2), a2 = null !== e3 ? e3.x : 0, o2 = null !== e3 ? e3.y : 0;
        et.setTexture2D(t2, 0), yt.copyTexSubImage2D(yt.TEXTURE_2D, n3, 0, 0, a2, o2, r2, s2), $2.unbindTexture();
      }, this.copyTextureToTexture = function(t2, e3, n3 = null, i2 = null, r2 = 0) {
        let s2, a2, o2, l2, c2, h2, u3, d3, p3;
        true !== t2.isTexture && (si("WebGLRenderer: copyTextureToTexture function signature has changed."), i2 = arguments[0] || null, t2 = arguments[1], e3 = arguments[2], r2 = arguments[3] || 0, n3 = null);
        const m2 = t2.isCompressedTexture ? t2.mipmaps[r2] : t2.image;
        null !== n3 ? (s2 = n3.max.x - n3.min.x, a2 = n3.max.y - n3.min.y, o2 = n3.isBox3 ? n3.max.z - n3.min.z : 1, l2 = n3.min.x, c2 = n3.min.y, h2 = n3.isBox3 ? n3.min.z : 0) : (s2 = m2.width, a2 = m2.height, o2 = m2.depth || 1, l2 = 0, c2 = 0, h2 = 0), null !== i2 ? (u3 = i2.x, d3 = i2.y, p3 = i2.z) : (u3 = 0, d3 = 0, p3 = 0);
        const f2 = vt2.convert(e3.format), g3 = vt2.convert(e3.type);
        let v2;
        e3.isData3DTexture ? (et.setTexture3D(e3, 0), v2 = yt.TEXTURE_3D) : e3.isDataArrayTexture || e3.isCompressedArrayTexture ? (et.setTexture2DArray(e3, 0), v2 = yt.TEXTURE_2D_ARRAY) : (et.setTexture2D(e3, 0), v2 = yt.TEXTURE_2D), yt.pixelStorei(yt.UNPACK_FLIP_Y_WEBGL, e3.flipY), yt.pixelStorei(yt.UNPACK_PREMULTIPLY_ALPHA_WEBGL, e3.premultiplyAlpha), yt.pixelStorei(yt.UNPACK_ALIGNMENT, e3.unpackAlignment);
        const _2 = yt.getParameter(yt.UNPACK_ROW_LENGTH), x2 = yt.getParameter(yt.UNPACK_IMAGE_HEIGHT), y3 = yt.getParameter(yt.UNPACK_SKIP_PIXELS), M4 = yt.getParameter(yt.UNPACK_SKIP_ROWS), S4 = yt.getParameter(yt.UNPACK_SKIP_IMAGES);
        yt.pixelStorei(yt.UNPACK_ROW_LENGTH, m2.width), yt.pixelStorei(yt.UNPACK_IMAGE_HEIGHT, m2.height), yt.pixelStorei(yt.UNPACK_SKIP_PIXELS, l2), yt.pixelStorei(yt.UNPACK_SKIP_ROWS, c2), yt.pixelStorei(yt.UNPACK_SKIP_IMAGES, h2);
        const b2 = t2.isDataArrayTexture || t2.isData3DTexture, T2 = e3.isDataArrayTexture || e3.isData3DTexture;
        if (t2.isRenderTargetTexture || t2.isDepthTexture) {
          const n4 = tt.get(t2), i3 = tt.get(e3), m3 = tt.get(n4.__renderTarget), f3 = tt.get(i3.__renderTarget);
          $2.bindFramebuffer(yt.READ_FRAMEBUFFER, m3.__webglFramebuffer), $2.bindFramebuffer(yt.DRAW_FRAMEBUFFER, f3.__webglFramebuffer);
          for (let n5 = 0; n5 < o2; n5++) b2 && yt.framebufferTextureLayer(yt.READ_FRAMEBUFFER, yt.COLOR_ATTACHMENT0, tt.get(t2).__webglTexture, r2, h2 + n5), t2.isDepthTexture ? (T2 && yt.framebufferTextureLayer(yt.DRAW_FRAMEBUFFER, yt.COLOR_ATTACHMENT0, tt.get(e3).__webglTexture, r2, p3 + n5), yt.blitFramebuffer(l2, c2, s2, a2, u3, d3, s2, a2, yt.DEPTH_BUFFER_BIT, yt.NEAREST)) : T2 ? yt.copyTexSubImage3D(v2, r2, u3, d3, p3 + n5, l2, c2, s2, a2) : yt.copyTexSubImage2D(v2, r2, u3, d3, p3 + n5, l2, c2, s2, a2);
          $2.bindFramebuffer(yt.READ_FRAMEBUFFER, null), $2.bindFramebuffer(yt.DRAW_FRAMEBUFFER, null);
        } else T2 ? t2.isDataTexture || t2.isData3DTexture ? yt.texSubImage3D(v2, r2, u3, d3, p3, s2, a2, o2, f2, g3, m2.data) : e3.isCompressedArrayTexture ? yt.compressedTexSubImage3D(v2, r2, u3, d3, p3, s2, a2, o2, f2, m2.data) : yt.texSubImage3D(v2, r2, u3, d3, p3, s2, a2, o2, f2, g3, m2) : t2.isDataTexture ? yt.texSubImage2D(yt.TEXTURE_2D, r2, u3, d3, s2, a2, f2, g3, m2.data) : t2.isCompressedTexture ? yt.compressedTexSubImage2D(yt.TEXTURE_2D, r2, u3, d3, m2.width, m2.height, f2, m2.data) : yt.texSubImage2D(yt.TEXTURE_2D, r2, u3, d3, s2, a2, f2, g3, m2);
        yt.pixelStorei(yt.UNPACK_ROW_LENGTH, _2), yt.pixelStorei(yt.UNPACK_IMAGE_HEIGHT, x2), yt.pixelStorei(yt.UNPACK_SKIP_PIXELS, y3), yt.pixelStorei(yt.UNPACK_SKIP_ROWS, M4), yt.pixelStorei(yt.UNPACK_SKIP_IMAGES, S4), 0 === r2 && e3.generateMipmaps && yt.generateMipmap(v2), $2.unbindTexture();
      }, this.copyTextureToTexture3D = function(t2, e3, n3 = null, i2 = null, r2 = 0) {
        return true !== t2.isTexture && (si("WebGLRenderer: copyTextureToTexture3D function signature has changed."), n3 = arguments[0] || null, i2 = arguments[1] || null, t2 = arguments[2], e3 = arguments[3], r2 = arguments[4] || 0), si('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(t2, e3, n3, i2, r2);
      }, this.initRenderTarget = function(t2) {
        void 0 === tt.get(t2).__webglFramebuffer && et.setupRenderTarget(t2);
      }, this.initTexture = function(t2) {
        t2.isCubeTexture ? et.setTextureCube(t2, 0) : t2.isData3DTexture ? et.setTexture3D(t2, 0) : t2.isDataArrayTexture || t2.isCompressedArrayTexture ? et.setTexture2DArray(t2, 0) : et.setTexture2D(t2, 0), $2.unbindTexture();
      }, this.resetState = function() {
        S3 = 0, b = 0, T = null, $2.reset(), _t.reset();
      }, "undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
    }
    get coordinateSystem() {
      return On;
    }
    get outputColorSpace() {
      return this._outputColorSpace;
    }
    set outputColorSpace(t2) {
      this._outputColorSpace = t2;
      const e2 = this.getContext();
      e2.drawingBufferColorspace = ai._getDrawingBufferColorSpace(t2), e2.unpackColorSpace = ai._getUnpackColorSpace();
    }
  };
  var rc = class extends Lr {
    constructor() {
      super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new fr(), this.environmentIntensity = 1, this.environmentRotation = new fr(), this.overrideMaterial = null, "undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
    }
    copy(t2, e2) {
      return super.copy(t2, e2), null !== t2.background && (this.background = t2.background.clone()), null !== t2.environment && (this.environment = t2.environment.clone()), null !== t2.fog && (this.fog = t2.fog.clone()), this.backgroundBlurriness = t2.backgroundBlurriness, this.backgroundIntensity = t2.backgroundIntensity, this.backgroundRotation.copy(t2.backgroundRotation), this.environmentIntensity = t2.environmentIntensity, this.environmentRotation.copy(t2.environmentRotation), null !== t2.overrideMaterial && (this.overrideMaterial = t2.overrideMaterial.clone()), this.matrixAutoUpdate = t2.matrixAutoUpdate, this;
    }
    toJSON(t2) {
      const e2 = super.toJSON(t2);
      return null !== this.fog && (e2.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e2.object.backgroundBlurriness = this.backgroundBlurriness), 1 !== this.backgroundIntensity && (e2.object.backgroundIntensity = this.backgroundIntensity), e2.object.backgroundRotation = this.backgroundRotation.toArray(), 1 !== this.environmentIntensity && (e2.object.environmentIntensity = this.environmentIntensity), e2.object.environmentRotation = this.environmentRotation.toArray(), e2;
    }
  };
  var ac = new Ci();
  var hc = new Ci();
  var uc = new Ci();
  var dc = new Ci();
  var pc = new Jn();
  var mc = new Jn();
  var fc = new sr();
  var gc = new Ci();
  var vc = new Ci();
  var _c = new Ci();
  var xc = new Jn();
  var yc = new Jn();
  var Mc = new Jn();
  var Tc = new Ci();
  var wc = new Ci();
  var Ac = new Ci();
  var Rc = new Mi();
  var Cc = new Mi();
  var Ic = new Ci();
  var Pc = new sr();
  var Lc = new Ci();
  var Uc = new Ji();
  var Dc = new sr();
  var Nc = new rr();
  var zc = new sr();
  var kc = new sr();
  var Gc = new sr();
  var Wc = new sr();
  var jc = new Li();
  var qc = new sr();
  var Yc = new Bs();
  var Zc = new Ji();
  var th = class {
    constructor() {
      this.index = 0, this.pool = [], this.list = [];
    }
    push(t2, e2, n2, i) {
      const r = this.pool, s = this.list;
      this.index >= r.length && r.push({ start: -1, count: -1, z: -1, index: -1 });
      const a = r[this.index];
      s.push(a), this.index++, a.start = t2, a.count = e2, a.z = n2, a.index = i;
    }
    reset() {
      this.list.length = 0, this.index = 0;
    }
  };
  var eh = new sr();
  var nh = new Kr(1, 1, 1);
  var ih = new oa();
  var rh = new Li();
  var sh = new Ji();
  var ah = new Ci();
  var oh = new Ci();
  var lh = new Ci();
  var ch = new th();
  var hh = new Bs();
  var fh = class extends ts {
    static get type() {
      return "LineBasicMaterial";
    }
    constructor(t2) {
      super(), this.isLineBasicMaterial = true, this.color = new Kr(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(t2);
    }
    copy(t2) {
      return super.copy(t2), this.color.copy(t2.color), this.map = t2.map, this.linewidth = t2.linewidth, this.linecap = t2.linecap, this.linejoin = t2.linejoin, this.fog = t2.fog, this;
    }
  };
  var gh = new Ci();
  var vh = new Ci();
  var _h = new sr();
  var xh = new rr();
  var yh = new Ji();
  var Mh = new Ci();
  var Sh = new Ci();
  var bh = class extends Lr {
    constructor(t2 = new Es(), e2 = new fh()) {
      super(), this.isLine = true, this.type = "Line", this.geometry = t2, this.material = e2, this.updateMorphTargets();
    }
    copy(t2, e2) {
      return super.copy(t2, e2), this.material = Array.isArray(t2.material) ? t2.material.slice() : t2.material, this.geometry = t2.geometry, this;
    }
    computeLineDistances() {
      const t2 = this.geometry;
      if (null === t2.index) {
        const e2 = t2.attributes.position, n2 = [0];
        for (let t3 = 1, i = e2.count; t3 < i; t3++) gh.fromBufferAttribute(e2, t3 - 1), vh.fromBufferAttribute(e2, t3), n2[t3] = n2[t3 - 1], n2[t3] += gh.distanceTo(vh);
        t2.setAttribute("lineDistance", new _s(n2, 1));
      } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      return this;
    }
    raycast(t2, e2) {
      const n2 = this.geometry, i = this.matrixWorld, r = t2.params.Line.threshold, s = n2.drawRange;
      if (null === n2.boundingSphere && n2.computeBoundingSphere(), yh.copy(n2.boundingSphere), yh.applyMatrix4(i), yh.radius += r, false === t2.ray.intersectsSphere(yh)) return;
      _h.copy(i).invert(), xh.copy(t2.ray).applyMatrix4(_h);
      const a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), o = a * a, l = this.isLineSegments ? 2 : 1, c = n2.index, h = n2.attributes.position;
      if (null !== c) {
        const n3 = Math.max(0, s.start), i2 = Math.min(c.count, s.start + s.count);
        for (let r2 = n3, s2 = i2 - 1; r2 < s2; r2 += l) {
          const n4 = c.getX(r2), i3 = c.getX(r2 + 1), s3 = Th(this, t2, xh, o, n4, i3);
          s3 && e2.push(s3);
        }
        if (this.isLineLoop) {
          const r2 = c.getX(i2 - 1), s2 = c.getX(n3), a2 = Th(this, t2, xh, o, r2, s2);
          a2 && e2.push(a2);
        }
      } else {
        const n3 = Math.max(0, s.start), i2 = Math.min(h.count, s.start + s.count);
        for (let r2 = n3, s2 = i2 - 1; r2 < s2; r2 += l) {
          const n4 = Th(this, t2, xh, o, r2, r2 + 1);
          n4 && e2.push(n4);
        }
        if (this.isLineLoop) {
          const r2 = Th(this, t2, xh, o, i2 - 1, n3);
          r2 && e2.push(r2);
        }
      }
    }
    updateMorphTargets() {
      const t2 = this.geometry.morphAttributes, e2 = Object.keys(t2);
      if (e2.length > 0) {
        const n2 = t2[e2[0]];
        if (void 0 !== n2) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let t3 = 0, e3 = n2.length; t3 < e3; t3++) {
            const e4 = n2[t3].name || String(t3);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[e4] = t3;
          }
        }
      }
    }
  };
  function Th(t2, e2, n2, i, r, s) {
    const a = t2.geometry.attributes.position;
    gh.fromBufferAttribute(a, r), vh.fromBufferAttribute(a, s);
    if (n2.distanceSqToSegment(gh, vh, Mh, Sh) > i) return;
    Mh.applyMatrix4(t2.matrixWorld);
    const o = e2.ray.origin.distanceTo(Mh);
    return o < e2.near || o > e2.far ? void 0 : { distance: o, point: Sh.clone().applyMatrix4(t2.matrixWorld), index: r, face: null, faceIndex: null, barycoord: null, object: t2 };
  }
  var wh = new Ci();
  var Eh = new Ci();
  var Ah = class extends bh {
    constructor(t2, e2) {
      super(t2, e2), this.isLineSegments = true, this.type = "LineSegments";
    }
    computeLineDistances() {
      const t2 = this.geometry;
      if (null === t2.index) {
        const e2 = t2.attributes.position, n2 = [];
        for (let t3 = 0, i = e2.count; t3 < i; t3 += 2) wh.fromBufferAttribute(e2, t3), Eh.fromBufferAttribute(e2, t3 + 1), n2[t3] = 0 === t3 ? 0 : n2[t3 - 1], n2[t3 + 1] = n2[t3] + wh.distanceTo(Eh);
        t2.setAttribute("lineDistance", new _s(n2, 1));
      } else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      return this;
    }
  };
  var Ih = new sr();
  var Ph = new rr();
  var Lh = new Ji();
  var Uh = new Ci();
  var Vh = class extends yi {
    constructor(t2, e2, n2, i, r, s, a, o, l) {
      super(t2, e2, n2, i, r, s, a, o, l), this.isCanvasTexture = true, this.needsUpdate = true;
    }
  };
  var Hh = class {
    constructor() {
      this.type = "Curve", this.arcLengthDivisions = 200;
    }
    getPoint() {
      return console.warn("THREE.Curve: .getPoint() not implemented."), null;
    }
    getPointAt(t2, e2) {
      const n2 = this.getUtoTmapping(t2);
      return this.getPoint(n2, e2);
    }
    getPoints(t2 = 5) {
      const e2 = [];
      for (let n2 = 0; n2 <= t2; n2++) e2.push(this.getPoint(n2 / t2));
      return e2;
    }
    getSpacedPoints(t2 = 5) {
      const e2 = [];
      for (let n2 = 0; n2 <= t2; n2++) e2.push(this.getPointAt(n2 / t2));
      return e2;
    }
    getLength() {
      const t2 = this.getLengths();
      return t2[t2.length - 1];
    }
    getLengths(t2 = this.arcLengthDivisions) {
      if (this.cacheArcLengths && this.cacheArcLengths.length === t2 + 1 && !this.needsUpdate) return this.cacheArcLengths;
      this.needsUpdate = false;
      const e2 = [];
      let n2, i = this.getPoint(0), r = 0;
      e2.push(0);
      for (let s = 1; s <= t2; s++) n2 = this.getPoint(s / t2), r += n2.distanceTo(i), e2.push(r), i = n2;
      return this.cacheArcLengths = e2, e2;
    }
    updateArcLengths() {
      this.needsUpdate = true, this.getLengths();
    }
    getUtoTmapping(t2, e2) {
      const n2 = this.getLengths();
      let i = 0;
      const r = n2.length;
      let s;
      s = e2 || t2 * n2[r - 1];
      let a, o = 0, l = r - 1;
      for (; o <= l; ) if (i = Math.floor(o + (l - o) / 2), a = n2[i] - s, a < 0) o = i + 1;
      else {
        if (!(a > 0)) {
          l = i;
          break;
        }
        l = i - 1;
      }
      if (i = l, n2[i] === s) return i / (r - 1);
      const c = n2[i];
      return (i + (s - c) / (n2[i + 1] - c)) / (r - 1);
    }
    getTangent(t2, e2) {
      const n2 = 1e-4;
      let i = t2 - n2, r = t2 + n2;
      i < 0 && (i = 0), r > 1 && (r = 1);
      const s = this.getPoint(i), a = this.getPoint(r), o = e2 || (s.isVector2 ? new Jn() : new Ci());
      return o.copy(a).sub(s).normalize(), o;
    }
    getTangentAt(t2, e2) {
      const n2 = this.getUtoTmapping(t2);
      return this.getTangent(n2, e2);
    }
    computeFrenetFrames(t2, e2) {
      const n2 = new Ci(), i = [], r = [], s = [], a = new Ci(), o = new sr();
      for (let e3 = 0; e3 <= t2; e3++) {
        const n3 = e3 / t2;
        i[e3] = this.getTangentAt(n3, new Ci());
      }
      r[0] = new Ci(), s[0] = new Ci();
      let l = Number.MAX_VALUE;
      const c = Math.abs(i[0].x), h = Math.abs(i[0].y), u2 = Math.abs(i[0].z);
      c <= l && (l = c, n2.set(1, 0, 0)), h <= l && (l = h, n2.set(0, 1, 0)), u2 <= l && n2.set(0, 0, 1), a.crossVectors(i[0], n2).normalize(), r[0].crossVectors(i[0], a), s[0].crossVectors(i[0], r[0]);
      for (let e3 = 1; e3 <= t2; e3++) {
        if (r[e3] = r[e3 - 1].clone(), s[e3] = s[e3 - 1].clone(), a.crossVectors(i[e3 - 1], i[e3]), a.length() > Number.EPSILON) {
          a.normalize();
          const t3 = Math.acos(Wn(i[e3 - 1].dot(i[e3]), -1, 1));
          r[e3].applyMatrix4(o.makeRotationAxis(a, t3));
        }
        s[e3].crossVectors(i[e3], r[e3]);
      }
      if (true === e2) {
        let e3 = Math.acos(Wn(r[0].dot(r[t2]), -1, 1));
        e3 /= t2, i[0].dot(a.crossVectors(r[0], r[t2])) > 0 && (e3 = -e3);
        for (let n3 = 1; n3 <= t2; n3++) r[n3].applyMatrix4(o.makeRotationAxis(i[n3], e3 * n3)), s[n3].crossVectors(i[n3], r[n3]);
      }
      return { tangents: i, normals: r, binormals: s };
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t2) {
      return this.arcLengthDivisions = t2.arcLengthDivisions, this;
    }
    toJSON() {
      const t2 = { metadata: { version: 4.6, type: "Curve", generator: "Curve.toJSON" } };
      return t2.arcLengthDivisions = this.arcLengthDivisions, t2.type = this.type, t2;
    }
    fromJSON(t2) {
      return this.arcLengthDivisions = t2.arcLengthDivisions, this;
    }
  };
  var Gh = class extends Hh {
    constructor(t2 = 0, e2 = 0, n2 = 1, i = 1, r = 0, s = 2 * Math.PI, a = false, o = 0) {
      super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = t2, this.aY = e2, this.xRadius = n2, this.yRadius = i, this.aStartAngle = r, this.aEndAngle = s, this.aClockwise = a, this.aRotation = o;
    }
    getPoint(t2, e2 = new Jn()) {
      const n2 = e2, i = 2 * Math.PI;
      let r = this.aEndAngle - this.aStartAngle;
      const s = Math.abs(r) < Number.EPSILON;
      for (; r < 0; ) r += i;
      for (; r > i; ) r -= i;
      r < Number.EPSILON && (r = s ? 0 : i), true !== this.aClockwise || s || (r === i ? r = -i : r -= i);
      const a = this.aStartAngle + t2 * r;
      let o = this.aX + this.xRadius * Math.cos(a), l = this.aY + this.yRadius * Math.sin(a);
      if (0 !== this.aRotation) {
        const t3 = Math.cos(this.aRotation), e3 = Math.sin(this.aRotation), n3 = o - this.aX, i2 = l - this.aY;
        o = n3 * t3 - i2 * e3 + this.aX, l = n3 * e3 + i2 * t3 + this.aY;
      }
      return n2.set(o, l);
    }
    copy(t2) {
      return super.copy(t2), this.aX = t2.aX, this.aY = t2.aY, this.xRadius = t2.xRadius, this.yRadius = t2.yRadius, this.aStartAngle = t2.aStartAngle, this.aEndAngle = t2.aEndAngle, this.aClockwise = t2.aClockwise, this.aRotation = t2.aRotation, this;
    }
    toJSON() {
      const t2 = super.toJSON();
      return t2.aX = this.aX, t2.aY = this.aY, t2.xRadius = this.xRadius, t2.yRadius = this.yRadius, t2.aStartAngle = this.aStartAngle, t2.aEndAngle = this.aEndAngle, t2.aClockwise = this.aClockwise, t2.aRotation = this.aRotation, t2;
    }
    fromJSON(t2) {
      return super.fromJSON(t2), this.aX = t2.aX, this.aY = t2.aY, this.xRadius = t2.xRadius, this.yRadius = t2.yRadius, this.aStartAngle = t2.aStartAngle, this.aEndAngle = t2.aEndAngle, this.aClockwise = t2.aClockwise, this.aRotation = t2.aRotation, this;
    }
  };
  var Wh = class extends Gh {
    constructor(t2, e2, n2, i, r, s) {
      super(t2, e2, n2, n2, i, r, s), this.isArcCurve = true, this.type = "ArcCurve";
    }
  };
  function Xh() {
    let t2 = 0, e2 = 0, n2 = 0, i = 0;
    function r(r2, s, a, o) {
      t2 = r2, e2 = a, n2 = -3 * r2 + 3 * s - 2 * a - o, i = 2 * r2 - 2 * s + a + o;
    }
    return { initCatmullRom: function(t3, e3, n3, i2, s) {
      r(e3, n3, s * (n3 - t3), s * (i2 - e3));
    }, initNonuniformCatmullRom: function(t3, e3, n3, i2, s, a, o) {
      let l = (e3 - t3) / s - (n3 - t3) / (s + a) + (n3 - e3) / a, c = (n3 - e3) / a - (i2 - e3) / (a + o) + (i2 - n3) / o;
      l *= a, c *= a, r(e3, n3, l, c);
    }, calc: function(r2) {
      const s = r2 * r2;
      return t2 + e2 * r2 + n2 * s + i * (s * r2);
    } };
  }
  var jh = new Ci();
  var qh = new Xh();
  var Yh = new Xh();
  var Zh = new Xh();
  var Jh = class extends Hh {
    constructor(t2 = [], e2 = false, n2 = "centripetal", i = 0.5) {
      super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = t2, this.closed = e2, this.curveType = n2, this.tension = i;
    }
    getPoint(t2, e2 = new Ci()) {
      const n2 = e2, i = this.points, r = i.length, s = (r - (this.closed ? 0 : 1)) * t2;
      let a, o, l = Math.floor(s), c = s - l;
      this.closed ? l += l > 0 ? 0 : (Math.floor(Math.abs(l) / r) + 1) * r : 0 === c && l === r - 1 && (l = r - 2, c = 1), this.closed || l > 0 ? a = i[(l - 1) % r] : (jh.subVectors(i[0], i[1]).add(i[0]), a = jh);
      const h = i[l % r], u2 = i[(l + 1) % r];
      if (this.closed || l + 2 < r ? o = i[(l + 2) % r] : (jh.subVectors(i[r - 1], i[r - 2]).add(i[r - 1]), o = jh), "centripetal" === this.curveType || "chordal" === this.curveType) {
        const t3 = "chordal" === this.curveType ? 0.5 : 0.25;
        let e3 = Math.pow(a.distanceToSquared(h), t3), n3 = Math.pow(h.distanceToSquared(u2), t3), i2 = Math.pow(u2.distanceToSquared(o), t3);
        n3 < 1e-4 && (n3 = 1), e3 < 1e-4 && (e3 = n3), i2 < 1e-4 && (i2 = n3), qh.initNonuniformCatmullRom(a.x, h.x, u2.x, o.x, e3, n3, i2), Yh.initNonuniformCatmullRom(a.y, h.y, u2.y, o.y, e3, n3, i2), Zh.initNonuniformCatmullRom(a.z, h.z, u2.z, o.z, e3, n3, i2);
      } else "catmullrom" === this.curveType && (qh.initCatmullRom(a.x, h.x, u2.x, o.x, this.tension), Yh.initCatmullRom(a.y, h.y, u2.y, o.y, this.tension), Zh.initCatmullRom(a.z, h.z, u2.z, o.z, this.tension));
      return n2.set(qh.calc(c), Yh.calc(c), Zh.calc(c)), n2;
    }
    copy(t2) {
      super.copy(t2), this.points = [];
      for (let e2 = 0, n2 = t2.points.length; e2 < n2; e2++) {
        const n3 = t2.points[e2];
        this.points.push(n3.clone());
      }
      return this.closed = t2.closed, this.curveType = t2.curveType, this.tension = t2.tension, this;
    }
    toJSON() {
      const t2 = super.toJSON();
      t2.points = [];
      for (let e2 = 0, n2 = this.points.length; e2 < n2; e2++) {
        const n3 = this.points[e2];
        t2.points.push(n3.toArray());
      }
      return t2.closed = this.closed, t2.curveType = this.curveType, t2.tension = this.tension, t2;
    }
    fromJSON(t2) {
      super.fromJSON(t2), this.points = [];
      for (let e2 = 0, n2 = t2.points.length; e2 < n2; e2++) {
        const n3 = t2.points[e2];
        this.points.push(new Ci().fromArray(n3));
      }
      return this.closed = t2.closed, this.curveType = t2.curveType, this.tension = t2.tension, this;
    }
  };
  function Kh(t2, e2, n2, i, r) {
    const s = 0.5 * (i - e2), a = 0.5 * (r - n2), o = t2 * t2;
    return (2 * n2 - 2 * i + s + a) * (t2 * o) + (-3 * n2 + 3 * i - 2 * s - a) * o + s * t2 + n2;
  }
  function $h(t2, e2, n2, i) {
    return (function(t3, e3) {
      const n3 = 1 - t3;
      return n3 * n3 * e3;
    })(t2, e2) + (function(t3, e3) {
      return 2 * (1 - t3) * t3 * e3;
    })(t2, n2) + (function(t3, e3) {
      return t3 * t3 * e3;
    })(t2, i);
  }
  function Qh(t2, e2, n2, i, r) {
    return (function(t3, e3) {
      const n3 = 1 - t3;
      return n3 * n3 * n3 * e3;
    })(t2, e2) + (function(t3, e3) {
      const n3 = 1 - t3;
      return 3 * n3 * n3 * t3 * e3;
    })(t2, n2) + (function(t3, e3) {
      return 3 * (1 - t3) * t3 * t3 * e3;
    })(t2, i) + (function(t3, e3) {
      return t3 * t3 * t3 * e3;
    })(t2, r);
  }
  var tu = class extends Hh {
    constructor(t2 = new Jn(), e2 = new Jn(), n2 = new Jn(), i = new Jn()) {
      super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = t2, this.v1 = e2, this.v2 = n2, this.v3 = i;
    }
    getPoint(t2, e2 = new Jn()) {
      const n2 = e2, i = this.v0, r = this.v1, s = this.v2, a = this.v3;
      return n2.set(Qh(t2, i.x, r.x, s.x, a.x), Qh(t2, i.y, r.y, s.y, a.y)), n2;
    }
    copy(t2) {
      return super.copy(t2), this.v0.copy(t2.v0), this.v1.copy(t2.v1), this.v2.copy(t2.v2), this.v3.copy(t2.v3), this;
    }
    toJSON() {
      const t2 = super.toJSON();
      return t2.v0 = this.v0.toArray(), t2.v1 = this.v1.toArray(), t2.v2 = this.v2.toArray(), t2.v3 = this.v3.toArray(), t2;
    }
    fromJSON(t2) {
      return super.fromJSON(t2), this.v0.fromArray(t2.v0), this.v1.fromArray(t2.v1), this.v2.fromArray(t2.v2), this.v3.fromArray(t2.v3), this;
    }
  };
  var eu = class extends Hh {
    constructor(t2 = new Ci(), e2 = new Ci(), n2 = new Ci(), i = new Ci()) {
      super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = t2, this.v1 = e2, this.v2 = n2, this.v3 = i;
    }
    getPoint(t2, e2 = new Ci()) {
      const n2 = e2, i = this.v0, r = this.v1, s = this.v2, a = this.v3;
      return n2.set(Qh(t2, i.x, r.x, s.x, a.x), Qh(t2, i.y, r.y, s.y, a.y), Qh(t2, i.z, r.z, s.z, a.z)), n2;
    }
    copy(t2) {
      return super.copy(t2), this.v0.copy(t2.v0), this.v1.copy(t2.v1), this.v2.copy(t2.v2), this.v3.copy(t2.v3), this;
    }
    toJSON() {
      const t2 = super.toJSON();
      return t2.v0 = this.v0.toArray(), t2.v1 = this.v1.toArray(), t2.v2 = this.v2.toArray(), t2.v3 = this.v3.toArray(), t2;
    }
    fromJSON(t2) {
      return super.fromJSON(t2), this.v0.fromArray(t2.v0), this.v1.fromArray(t2.v1), this.v2.fromArray(t2.v2), this.v3.fromArray(t2.v3), this;
    }
  };
  var nu = class extends Hh {
    constructor(t2 = new Jn(), e2 = new Jn()) {
      super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = t2, this.v2 = e2;
    }
    getPoint(t2, e2 = new Jn()) {
      const n2 = e2;
      return 1 === t2 ? n2.copy(this.v2) : (n2.copy(this.v2).sub(this.v1), n2.multiplyScalar(t2).add(this.v1)), n2;
    }
    getPointAt(t2, e2) {
      return this.getPoint(t2, e2);
    }
    getTangent(t2, e2 = new Jn()) {
      return e2.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(t2, e2) {
      return this.getTangent(t2, e2);
    }
    copy(t2) {
      return super.copy(t2), this.v1.copy(t2.v1), this.v2.copy(t2.v2), this;
    }
    toJSON() {
      const t2 = super.toJSON();
      return t2.v1 = this.v1.toArray(), t2.v2 = this.v2.toArray(), t2;
    }
    fromJSON(t2) {
      return super.fromJSON(t2), this.v1.fromArray(t2.v1), this.v2.fromArray(t2.v2), this;
    }
  };
  var iu = class extends Hh {
    constructor(t2 = new Ci(), e2 = new Ci()) {
      super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = t2, this.v2 = e2;
    }
    getPoint(t2, e2 = new Ci()) {
      const n2 = e2;
      return 1 === t2 ? n2.copy(this.v2) : (n2.copy(this.v2).sub(this.v1), n2.multiplyScalar(t2).add(this.v1)), n2;
    }
    getPointAt(t2, e2) {
      return this.getPoint(t2, e2);
    }
    getTangent(t2, e2 = new Ci()) {
      return e2.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(t2, e2) {
      return this.getTangent(t2, e2);
    }
    copy(t2) {
      return super.copy(t2), this.v1.copy(t2.v1), this.v2.copy(t2.v2), this;
    }
    toJSON() {
      const t2 = super.toJSON();
      return t2.v1 = this.v1.toArray(), t2.v2 = this.v2.toArray(), t2;
    }
    fromJSON(t2) {
      return super.fromJSON(t2), this.v1.fromArray(t2.v1), this.v2.fromArray(t2.v2), this;
    }
  };
  var ru = class extends Hh {
    constructor(t2 = new Jn(), e2 = new Jn(), n2 = new Jn()) {
      super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = t2, this.v1 = e2, this.v2 = n2;
    }
    getPoint(t2, e2 = new Jn()) {
      const n2 = e2, i = this.v0, r = this.v1, s = this.v2;
      return n2.set($h(t2, i.x, r.x, s.x), $h(t2, i.y, r.y, s.y)), n2;
    }
    copy(t2) {
      return super.copy(t2), this.v0.copy(t2.v0), this.v1.copy(t2.v1), this.v2.copy(t2.v2), this;
    }
    toJSON() {
      const t2 = super.toJSON();
      return t2.v0 = this.v0.toArray(), t2.v1 = this.v1.toArray(), t2.v2 = this.v2.toArray(), t2;
    }
    fromJSON(t2) {
      return super.fromJSON(t2), this.v0.fromArray(t2.v0), this.v1.fromArray(t2.v1), this.v2.fromArray(t2.v2), this;
    }
  };
  var su = class extends Hh {
    constructor(t2 = new Ci(), e2 = new Ci(), n2 = new Ci()) {
      super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = t2, this.v1 = e2, this.v2 = n2;
    }
    getPoint(t2, e2 = new Ci()) {
      const n2 = e2, i = this.v0, r = this.v1, s = this.v2;
      return n2.set($h(t2, i.x, r.x, s.x), $h(t2, i.y, r.y, s.y), $h(t2, i.z, r.z, s.z)), n2;
    }
    copy(t2) {
      return super.copy(t2), this.v0.copy(t2.v0), this.v1.copy(t2.v1), this.v2.copy(t2.v2), this;
    }
    toJSON() {
      const t2 = super.toJSON();
      return t2.v0 = this.v0.toArray(), t2.v1 = this.v1.toArray(), t2.v2 = this.v2.toArray(), t2;
    }
    fromJSON(t2) {
      return super.fromJSON(t2), this.v0.fromArray(t2.v0), this.v1.fromArray(t2.v1), this.v2.fromArray(t2.v2), this;
    }
  };
  var au = class extends Hh {
    constructor(t2 = []) {
      super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = t2;
    }
    getPoint(t2, e2 = new Jn()) {
      const n2 = e2, i = this.points, r = (i.length - 1) * t2, s = Math.floor(r), a = r - s, o = i[0 === s ? s : s - 1], l = i[s], c = i[s > i.length - 2 ? i.length - 1 : s + 1], h = i[s > i.length - 3 ? i.length - 1 : s + 2];
      return n2.set(Kh(a, o.x, l.x, c.x, h.x), Kh(a, o.y, l.y, c.y, h.y)), n2;
    }
    copy(t2) {
      super.copy(t2), this.points = [];
      for (let e2 = 0, n2 = t2.points.length; e2 < n2; e2++) {
        const n3 = t2.points[e2];
        this.points.push(n3.clone());
      }
      return this;
    }
    toJSON() {
      const t2 = super.toJSON();
      t2.points = [];
      for (let e2 = 0, n2 = this.points.length; e2 < n2; e2++) {
        const n3 = this.points[e2];
        t2.points.push(n3.toArray());
      }
      return t2;
    }
    fromJSON(t2) {
      super.fromJSON(t2), this.points = [];
      for (let e2 = 0, n2 = t2.points.length; e2 < n2; e2++) {
        const n3 = t2.points[e2];
        this.points.push(new Jn().fromArray(n3));
      }
      return this;
    }
  };
  var ou = Object.freeze({ __proto__: null, ArcCurve: Wh, CatmullRomCurve3: Jh, CubicBezierCurve: tu, CubicBezierCurve3: eu, EllipseCurve: Gh, LineCurve: nu, LineCurve3: iu, QuadraticBezierCurve: ru, QuadraticBezierCurve3: su, SplineCurve: au });
  var lu = class extends Hh {
    constructor() {
      super(), this.type = "CurvePath", this.curves = [], this.autoClose = false;
    }
    add(t2) {
      this.curves.push(t2);
    }
    closePath() {
      const t2 = this.curves[0].getPoint(0), e2 = this.curves[this.curves.length - 1].getPoint(1);
      if (!t2.equals(e2)) {
        const n2 = true === t2.isVector2 ? "LineCurve" : "LineCurve3";
        this.curves.push(new ou[n2](e2, t2));
      }
      return this;
    }
    getPoint(t2, e2) {
      const n2 = t2 * this.getLength(), i = this.getCurveLengths();
      let r = 0;
      for (; r < i.length; ) {
        if (i[r] >= n2) {
          const t3 = i[r] - n2, s = this.curves[r], a = s.getLength(), o = 0 === a ? 0 : 1 - t3 / a;
          return s.getPointAt(o, e2);
        }
        r++;
      }
      return null;
    }
    getLength() {
      const t2 = this.getCurveLengths();
      return t2[t2.length - 1];
    }
    updateArcLengths() {
      this.needsUpdate = true, this.cacheLengths = null, this.getCurveLengths();
    }
    getCurveLengths() {
      if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
      const t2 = [];
      let e2 = 0;
      for (let n2 = 0, i = this.curves.length; n2 < i; n2++) e2 += this.curves[n2].getLength(), t2.push(e2);
      return this.cacheLengths = t2, t2;
    }
    getSpacedPoints(t2 = 40) {
      const e2 = [];
      for (let n2 = 0; n2 <= t2; n2++) e2.push(this.getPoint(n2 / t2));
      return this.autoClose && e2.push(e2[0]), e2;
    }
    getPoints(t2 = 12) {
      const e2 = [];
      let n2;
      for (let i = 0, r = this.curves; i < r.length; i++) {
        const s = r[i], a = s.isEllipseCurve ? 2 * t2 : s.isLineCurve || s.isLineCurve3 ? 1 : s.isSplineCurve ? t2 * s.points.length : t2, o = s.getPoints(a);
        for (let t3 = 0; t3 < o.length; t3++) {
          const i2 = o[t3];
          n2 && n2.equals(i2) || (e2.push(i2), n2 = i2);
        }
      }
      return this.autoClose && e2.length > 1 && !e2[e2.length - 1].equals(e2[0]) && e2.push(e2[0]), e2;
    }
    copy(t2) {
      super.copy(t2), this.curves = [];
      for (let e2 = 0, n2 = t2.curves.length; e2 < n2; e2++) {
        const n3 = t2.curves[e2];
        this.curves.push(n3.clone());
      }
      return this.autoClose = t2.autoClose, this;
    }
    toJSON() {
      const t2 = super.toJSON();
      t2.autoClose = this.autoClose, t2.curves = [];
      for (let e2 = 0, n2 = this.curves.length; e2 < n2; e2++) {
        const n3 = this.curves[e2];
        t2.curves.push(n3.toJSON());
      }
      return t2;
    }
    fromJSON(t2) {
      super.fromJSON(t2), this.autoClose = t2.autoClose, this.curves = [];
      for (let e2 = 0, n2 = t2.curves.length; e2 < n2; e2++) {
        const n3 = t2.curves[e2];
        this.curves.push(new ou[n3.type]().fromJSON(n3));
      }
      return this;
    }
  };
  var cu = class extends lu {
    constructor(t2) {
      super(), this.type = "Path", this.currentPoint = new Jn(), t2 && this.setFromPoints(t2);
    }
    setFromPoints(t2) {
      this.moveTo(t2[0].x, t2[0].y);
      for (let e2 = 1, n2 = t2.length; e2 < n2; e2++) this.lineTo(t2[e2].x, t2[e2].y);
      return this;
    }
    moveTo(t2, e2) {
      return this.currentPoint.set(t2, e2), this;
    }
    lineTo(t2, e2) {
      const n2 = new nu(this.currentPoint.clone(), new Jn(t2, e2));
      return this.curves.push(n2), this.currentPoint.set(t2, e2), this;
    }
    quadraticCurveTo(t2, e2, n2, i) {
      const r = new ru(this.currentPoint.clone(), new Jn(t2, e2), new Jn(n2, i));
      return this.curves.push(r), this.currentPoint.set(n2, i), this;
    }
    bezierCurveTo(t2, e2, n2, i, r, s) {
      const a = new tu(this.currentPoint.clone(), new Jn(t2, e2), new Jn(n2, i), new Jn(r, s));
      return this.curves.push(a), this.currentPoint.set(r, s), this;
    }
    splineThru(t2) {
      const e2 = [this.currentPoint.clone()].concat(t2), n2 = new au(e2);
      return this.curves.push(n2), this.currentPoint.copy(t2[t2.length - 1]), this;
    }
    arc(t2, e2, n2, i, r, s) {
      const a = this.currentPoint.x, o = this.currentPoint.y;
      return this.absarc(t2 + a, e2 + o, n2, i, r, s), this;
    }
    absarc(t2, e2, n2, i, r, s) {
      return this.absellipse(t2, e2, n2, n2, i, r, s), this;
    }
    ellipse(t2, e2, n2, i, r, s, a, o) {
      const l = this.currentPoint.x, c = this.currentPoint.y;
      return this.absellipse(t2 + l, e2 + c, n2, i, r, s, a, o), this;
    }
    absellipse(t2, e2, n2, i, r, s, a, o) {
      const l = new Gh(t2, e2, n2, i, r, s, a, o);
      if (this.curves.length > 0) {
        const t3 = l.getPoint(0);
        t3.equals(this.currentPoint) || this.lineTo(t3.x, t3.y);
      }
      this.curves.push(l);
      const c = l.getPoint(1);
      return this.currentPoint.copy(c), this;
    }
    copy(t2) {
      return super.copy(t2), this.currentPoint.copy(t2.currentPoint), this;
    }
    toJSON() {
      const t2 = super.toJSON();
      return t2.currentPoint = this.currentPoint.toArray(), t2;
    }
    fromJSON(t2) {
      return super.fromJSON(t2), this.currentPoint.fromArray(t2.currentPoint), this;
    }
  };
  var hu = class _hu extends Es {
    constructor(t2 = [new Jn(0, -0.5), new Jn(0.5, 0), new Jn(0, 0.5)], e2 = 12, n2 = 0, i = 2 * Math.PI) {
      super(), this.type = "LatheGeometry", this.parameters = { points: t2, segments: e2, phiStart: n2, phiLength: i }, e2 = Math.floor(e2), i = Wn(i, 0, 2 * Math.PI);
      const r = [], s = [], a = [], o = [], l = [], c = 1 / e2, h = new Ci(), u2 = new Jn(), d2 = new Ci(), p2 = new Ci(), m = new Ci();
      let f = 0, g2 = 0;
      for (let e3 = 0; e3 <= t2.length - 1; e3++) switch (e3) {
        case 0:
          f = t2[e3 + 1].x - t2[e3].x, g2 = t2[e3 + 1].y - t2[e3].y, d2.x = 1 * g2, d2.y = -f, d2.z = 0 * g2, m.copy(d2), d2.normalize(), o.push(d2.x, d2.y, d2.z);
          break;
        case t2.length - 1:
          o.push(m.x, m.y, m.z);
          break;
        default:
          f = t2[e3 + 1].x - t2[e3].x, g2 = t2[e3 + 1].y - t2[e3].y, d2.x = 1 * g2, d2.y = -f, d2.z = 0 * g2, p2.copy(d2), d2.x += m.x, d2.y += m.y, d2.z += m.z, d2.normalize(), o.push(d2.x, d2.y, d2.z), m.copy(p2);
      }
      for (let r2 = 0; r2 <= e2; r2++) {
        const d3 = n2 + r2 * c * i, p3 = Math.sin(d3), m2 = Math.cos(d3);
        for (let n3 = 0; n3 <= t2.length - 1; n3++) {
          h.x = t2[n3].x * p3, h.y = t2[n3].y, h.z = t2[n3].x * m2, s.push(h.x, h.y, h.z), u2.x = r2 / e2, u2.y = n3 / (t2.length - 1), a.push(u2.x, u2.y);
          const i2 = o[3 * n3 + 0] * p3, c2 = o[3 * n3 + 1], d4 = o[3 * n3 + 0] * m2;
          l.push(i2, c2, d4);
        }
      }
      for (let n3 = 0; n3 < e2; n3++) for (let e3 = 0; e3 < t2.length - 1; e3++) {
        const i2 = e3 + n3 * t2.length, s2 = i2, a2 = i2 + t2.length, o2 = i2 + t2.length + 1, l2 = i2 + 1;
        r.push(s2, a2, l2), r.push(o2, l2, a2);
      }
      this.setIndex(r), this.setAttribute("position", new _s(s, 3)), this.setAttribute("uv", new _s(a, 2)), this.setAttribute("normal", new _s(l, 3));
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
    static fromJSON(t2) {
      return new _hu(t2.points, t2.segments, t2.phiStart, t2.phiLength);
    }
  };
  var uu = class _uu extends hu {
    constructor(t2 = 1, e2 = 1, n2 = 4, i = 8) {
      const r = new cu();
      r.absarc(0, -e2 / 2, t2, 1.5 * Math.PI, 0), r.absarc(0, e2 / 2, t2, 0, 0.5 * Math.PI), super(r.getPoints(n2), i), this.type = "CapsuleGeometry", this.parameters = { radius: t2, length: e2, capSegments: n2, radialSegments: i };
    }
    static fromJSON(t2) {
      return new _uu(t2.radius, t2.length, t2.capSegments, t2.radialSegments);
    }
  };
  var du = class _du extends Es {
    constructor(t2 = 1, e2 = 32, n2 = 0, i = 2 * Math.PI) {
      super(), this.type = "CircleGeometry", this.parameters = { radius: t2, segments: e2, thetaStart: n2, thetaLength: i }, e2 = Math.max(3, e2);
      const r = [], s = [], a = [], o = [], l = new Ci(), c = new Jn();
      s.push(0, 0, 0), a.push(0, 0, 1), o.push(0.5, 0.5);
      for (let r2 = 0, h = 3; r2 <= e2; r2++, h += 3) {
        const u2 = n2 + r2 / e2 * i;
        l.x = t2 * Math.cos(u2), l.y = t2 * Math.sin(u2), s.push(l.x, l.y, l.z), a.push(0, 0, 1), c.x = (s[h] / t2 + 1) / 2, c.y = (s[h + 1] / t2 + 1) / 2, o.push(c.x, c.y);
      }
      for (let t3 = 1; t3 <= e2; t3++) r.push(t3, t3 + 1, 0);
      this.setIndex(r), this.setAttribute("position", new _s(s, 3)), this.setAttribute("normal", new _s(a, 3)), this.setAttribute("uv", new _s(o, 2));
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
    static fromJSON(t2) {
      return new _du(t2.radius, t2.segments, t2.thetaStart, t2.thetaLength);
    }
  };
  var pu = class _pu extends Es {
    constructor(t2 = 1, e2 = 1, n2 = 1, i = 32, r = 1, s = false, a = 0, o = 2 * Math.PI) {
      super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: t2, radiusBottom: e2, height: n2, radialSegments: i, heightSegments: r, openEnded: s, thetaStart: a, thetaLength: o };
      const l = this;
      i = Math.floor(i), r = Math.floor(r);
      const c = [], h = [], u2 = [], d2 = [];
      let p2 = 0;
      const m = [], f = n2 / 2;
      let g2 = 0;
      function v(n3) {
        const r2 = p2, s2 = new Jn(), m2 = new Ci();
        let v2 = 0;
        const _ = true === n3 ? t2 : e2, x = true === n3 ? 1 : -1;
        for (let t3 = 1; t3 <= i; t3++) h.push(0, f * x, 0), u2.push(0, x, 0), d2.push(0.5, 0.5), p2++;
        const y2 = p2;
        for (let t3 = 0; t3 <= i; t3++) {
          const e3 = t3 / i * o + a, n4 = Math.cos(e3), r3 = Math.sin(e3);
          m2.x = _ * r3, m2.y = f * x, m2.z = _ * n4, h.push(m2.x, m2.y, m2.z), u2.push(0, x, 0), s2.x = 0.5 * n4 + 0.5, s2.y = 0.5 * r3 * x + 0.5, d2.push(s2.x, s2.y), p2++;
        }
        for (let t3 = 0; t3 < i; t3++) {
          const e3 = r2 + t3, i2 = y2 + t3;
          true === n3 ? c.push(i2, i2 + 1, e3) : c.push(i2 + 1, i2, e3), v2 += 3;
        }
        l.addGroup(g2, v2, true === n3 ? 1 : 2), g2 += v2;
      }
      !(function() {
        const s2 = new Ci(), v2 = new Ci();
        let _ = 0;
        const x = (e2 - t2) / n2;
        for (let l2 = 0; l2 <= r; l2++) {
          const c2 = [], g3 = l2 / r, _2 = g3 * (e2 - t2) + t2;
          for (let t3 = 0; t3 <= i; t3++) {
            const e3 = t3 / i, r2 = e3 * o + a, l3 = Math.sin(r2), m2 = Math.cos(r2);
            v2.x = _2 * l3, v2.y = -g3 * n2 + f, v2.z = _2 * m2, h.push(v2.x, v2.y, v2.z), s2.set(l3, x, m2).normalize(), u2.push(s2.x, s2.y, s2.z), d2.push(e3, 1 - g3), c2.push(p2++);
          }
          m.push(c2);
        }
        for (let n3 = 0; n3 < i; n3++) for (let i2 = 0; i2 < r; i2++) {
          const s3 = m[i2][n3], a2 = m[i2 + 1][n3], o2 = m[i2 + 1][n3 + 1], l2 = m[i2][n3 + 1];
          (t2 > 0 || 0 !== i2) && (c.push(s3, a2, l2), _ += 3), (e2 > 0 || i2 !== r - 1) && (c.push(a2, o2, l2), _ += 3);
        }
        l.addGroup(g2, _, 0), g2 += _;
      })(), false === s && (t2 > 0 && v(true), e2 > 0 && v(false)), this.setIndex(c), this.setAttribute("position", new _s(h, 3)), this.setAttribute("normal", new _s(u2, 3)), this.setAttribute("uv", new _s(d2, 2));
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
    static fromJSON(t2) {
      return new _pu(t2.radiusTop, t2.radiusBottom, t2.height, t2.radialSegments, t2.heightSegments, t2.openEnded, t2.thetaStart, t2.thetaLength);
    }
  };
  var mu = class _mu extends pu {
    constructor(t2 = 1, e2 = 1, n2 = 32, i = 1, r = false, s = 0, a = 2 * Math.PI) {
      super(0, t2, e2, n2, i, r, s, a), this.type = "ConeGeometry", this.parameters = { radius: t2, height: e2, radialSegments: n2, heightSegments: i, openEnded: r, thetaStart: s, thetaLength: a };
    }
    static fromJSON(t2) {
      return new _mu(t2.radius, t2.height, t2.radialSegments, t2.heightSegments, t2.openEnded, t2.thetaStart, t2.thetaLength);
    }
  };
  var fu = class _fu extends Es {
    constructor(t2 = [], e2 = [], n2 = 1, i = 0) {
      super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: t2, indices: e2, radius: n2, detail: i };
      const r = [], s = [];
      function a(t3, e3, n3, i2) {
        const r2 = i2 + 1, s2 = [];
        for (let i3 = 0; i3 <= r2; i3++) {
          s2[i3] = [];
          const a2 = t3.clone().lerp(n3, i3 / r2), o2 = e3.clone().lerp(n3, i3 / r2), l2 = r2 - i3;
          for (let t4 = 0; t4 <= l2; t4++) s2[i3][t4] = 0 === t4 && i3 === r2 ? a2 : a2.clone().lerp(o2, t4 / l2);
        }
        for (let t4 = 0; t4 < r2; t4++) for (let e4 = 0; e4 < 2 * (r2 - t4) - 1; e4++) {
          const n4 = Math.floor(e4 / 2);
          e4 % 2 == 0 ? (o(s2[t4][n4 + 1]), o(s2[t4 + 1][n4]), o(s2[t4][n4])) : (o(s2[t4][n4 + 1]), o(s2[t4 + 1][n4 + 1]), o(s2[t4 + 1][n4]));
        }
      }
      function o(t3) {
        r.push(t3.x, t3.y, t3.z);
      }
      function l(e3, n3) {
        const i2 = 3 * e3;
        n3.x = t2[i2 + 0], n3.y = t2[i2 + 1], n3.z = t2[i2 + 2];
      }
      function c(t3, e3, n3, i2) {
        i2 < 0 && 1 === t3.x && (s[e3] = t3.x - 1), 0 === n3.x && 0 === n3.z && (s[e3] = i2 / 2 / Math.PI + 0.5);
      }
      function h(t3) {
        return Math.atan2(t3.z, -t3.x);
      }
      !(function(t3) {
        const n3 = new Ci(), i2 = new Ci(), r2 = new Ci();
        for (let s2 = 0; s2 < e2.length; s2 += 3) l(e2[s2 + 0], n3), l(e2[s2 + 1], i2), l(e2[s2 + 2], r2), a(n3, i2, r2, t3);
      })(i), (function(t3) {
        const e3 = new Ci();
        for (let n3 = 0; n3 < r.length; n3 += 3) e3.x = r[n3 + 0], e3.y = r[n3 + 1], e3.z = r[n3 + 2], e3.normalize().multiplyScalar(t3), r[n3 + 0] = e3.x, r[n3 + 1] = e3.y, r[n3 + 2] = e3.z;
      })(n2), (function() {
        const t3 = new Ci();
        for (let n3 = 0; n3 < r.length; n3 += 3) {
          t3.x = r[n3 + 0], t3.y = r[n3 + 1], t3.z = r[n3 + 2];
          const i2 = h(t3) / 2 / Math.PI + 0.5, a2 = (e3 = t3, Math.atan2(-e3.y, Math.sqrt(e3.x * e3.x + e3.z * e3.z)) / Math.PI + 0.5);
          s.push(i2, 1 - a2);
        }
        var e3;
        (function() {
          const t4 = new Ci(), e4 = new Ci(), n3 = new Ci(), i2 = new Ci(), a2 = new Jn(), o2 = new Jn(), l2 = new Jn();
          for (let u2 = 0, d2 = 0; u2 < r.length; u2 += 9, d2 += 6) {
            t4.set(r[u2 + 0], r[u2 + 1], r[u2 + 2]), e4.set(r[u2 + 3], r[u2 + 4], r[u2 + 5]), n3.set(r[u2 + 6], r[u2 + 7], r[u2 + 8]), a2.set(s[d2 + 0], s[d2 + 1]), o2.set(s[d2 + 2], s[d2 + 3]), l2.set(s[d2 + 4], s[d2 + 5]), i2.copy(t4).add(e4).add(n3).divideScalar(3);
            const p2 = h(i2);
            c(a2, d2 + 0, t4, p2), c(o2, d2 + 2, e4, p2), c(l2, d2 + 4, n3, p2);
          }
        })(), (function() {
          for (let t4 = 0; t4 < s.length; t4 += 6) {
            const e4 = s[t4 + 0], n3 = s[t4 + 2], i2 = s[t4 + 4], r2 = Math.max(e4, n3, i2), a2 = Math.min(e4, n3, i2);
            r2 > 0.9 && a2 < 0.1 && (e4 < 0.2 && (s[t4 + 0] += 1), n3 < 0.2 && (s[t4 + 2] += 1), i2 < 0.2 && (s[t4 + 4] += 1));
          }
        })();
      })(), this.setAttribute("position", new _s(r, 3)), this.setAttribute("normal", new _s(r.slice(), 3)), this.setAttribute("uv", new _s(s, 2)), 0 === i ? this.computeVertexNormals() : this.normalizeNormals();
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
    static fromJSON(t2) {
      return new _fu(t2.vertices, t2.indices, t2.radius, t2.details);
    }
  };
  var gu = class _gu extends fu {
    constructor(t2 = 1, e2 = 0) {
      const n2 = (1 + Math.sqrt(5)) / 2, i = 1 / n2;
      super([-1, -1, -1, -1, -1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, 1, 1, 1, -1, 1, 1, 1, 0, -i, -n2, 0, -i, n2, 0, i, -n2, 0, i, n2, -i, -n2, 0, -i, n2, 0, i, -n2, 0, i, n2, 0, -n2, 0, -i, n2, 0, -i, -n2, 0, i, n2, 0, i], [3, 11, 7, 3, 7, 15, 3, 15, 13, 7, 19, 17, 7, 17, 6, 7, 6, 15, 17, 4, 8, 17, 8, 10, 17, 10, 6, 8, 0, 16, 8, 16, 2, 8, 2, 10, 0, 12, 1, 0, 1, 18, 0, 18, 16, 6, 10, 2, 6, 2, 13, 6, 13, 15, 2, 16, 18, 2, 18, 3, 2, 3, 13, 18, 1, 9, 18, 9, 11, 18, 11, 3, 4, 14, 12, 4, 12, 0, 4, 0, 8, 11, 9, 5, 11, 5, 19, 11, 19, 7, 19, 5, 14, 19, 14, 4, 19, 4, 17, 1, 12, 14, 1, 14, 5, 1, 5, 9], t2, e2), this.type = "DodecahedronGeometry", this.parameters = { radius: t2, detail: e2 };
    }
    static fromJSON(t2) {
      return new _gu(t2.radius, t2.detail);
    }
  };
  var vu = new Ci();
  var _u = new Ci();
  var xu = new Ci();
  var yu = new jr();
  var Mu = class extends Es {
    constructor(t2 = null, e2 = 1) {
      if (super(), this.type = "EdgesGeometry", this.parameters = { geometry: t2, thresholdAngle: e2 }, null !== t2) {
        const n2 = 4, i = Math.pow(10, n2), r = Math.cos(Vn * e2), s = t2.getIndex(), a = t2.getAttribute("position"), o = s ? s.count : a.count, l = [0, 0, 0], c = ["a", "b", "c"], h = new Array(3), u2 = {}, d2 = [];
        for (let t3 = 0; t3 < o; t3 += 3) {
          s ? (l[0] = s.getX(t3), l[1] = s.getX(t3 + 1), l[2] = s.getX(t3 + 2)) : (l[0] = t3, l[1] = t3 + 1, l[2] = t3 + 2);
          const { a: e3, b: n3, c: o2 } = yu;
          if (e3.fromBufferAttribute(a, l[0]), n3.fromBufferAttribute(a, l[1]), o2.fromBufferAttribute(a, l[2]), yu.getNormal(xu), h[0] = `${Math.round(e3.x * i)},${Math.round(e3.y * i)},${Math.round(e3.z * i)}`, h[1] = `${Math.round(n3.x * i)},${Math.round(n3.y * i)},${Math.round(n3.z * i)}`, h[2] = `${Math.round(o2.x * i)},${Math.round(o2.y * i)},${Math.round(o2.z * i)}`, h[0] !== h[1] && h[1] !== h[2] && h[2] !== h[0]) for (let t4 = 0; t4 < 3; t4++) {
            const e4 = (t4 + 1) % 3, n4 = h[t4], i2 = h[e4], s2 = yu[c[t4]], a2 = yu[c[e4]], o3 = `${n4}_${i2}`, p2 = `${i2}_${n4}`;
            p2 in u2 && u2[p2] ? (xu.dot(u2[p2].normal) <= r && (d2.push(s2.x, s2.y, s2.z), d2.push(a2.x, a2.y, a2.z)), u2[p2] = null) : o3 in u2 || (u2[o3] = { index0: l[t4], index1: l[e4], normal: xu.clone() });
          }
        }
        for (const t3 in u2) if (u2[t3]) {
          const { index0: e3, index1: n3 } = u2[t3];
          vu.fromBufferAttribute(a, e3), _u.fromBufferAttribute(a, n3), d2.push(vu.x, vu.y, vu.z), d2.push(_u.x, _u.y, _u.z);
        }
        this.setAttribute("position", new _s(d2, 3));
      }
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
  };
  var Su = class extends cu {
    constructor(t2) {
      super(t2), this.uuid = Gn(), this.type = "Shape", this.holes = [];
    }
    getPointsHoles(t2) {
      const e2 = [];
      for (let n2 = 0, i = this.holes.length; n2 < i; n2++) e2[n2] = this.holes[n2].getPoints(t2);
      return e2;
    }
    extractPoints(t2) {
      return { shape: this.getPoints(t2), holes: this.getPointsHoles(t2) };
    }
    copy(t2) {
      super.copy(t2), this.holes = [];
      for (let e2 = 0, n2 = t2.holes.length; e2 < n2; e2++) {
        const n3 = t2.holes[e2];
        this.holes.push(n3.clone());
      }
      return this;
    }
    toJSON() {
      const t2 = super.toJSON();
      t2.uuid = this.uuid, t2.holes = [];
      for (let e2 = 0, n2 = this.holes.length; e2 < n2; e2++) {
        const n3 = this.holes[e2];
        t2.holes.push(n3.toJSON());
      }
      return t2;
    }
    fromJSON(t2) {
      super.fromJSON(t2), this.uuid = t2.uuid, this.holes = [];
      for (let e2 = 0, n2 = t2.holes.length; e2 < n2; e2++) {
        const n3 = t2.holes[e2];
        this.holes.push(new cu().fromJSON(n3));
      }
      return this;
    }
  };
  var bu = function(t2, e2, n2 = 2) {
    const i = e2 && e2.length, r = i ? e2[0] * n2 : t2.length;
    let s = Tu(t2, 0, r, n2, true);
    const a = [];
    if (!s || s.next === s.prev) return a;
    let o, l, c, h, u2, d2, p2;
    if (i && (s = (function(t3, e3, n3, i2) {
      const r2 = [];
      let s2, a2, o2, l2, c2;
      for (s2 = 0, a2 = e3.length; s2 < a2; s2++) o2 = e3[s2] * i2, l2 = s2 < a2 - 1 ? e3[s2 + 1] * i2 : t3.length, c2 = Tu(t3, o2, l2, i2, false), c2 === c2.next && (c2.steiner = true), r2.push(Nu(c2));
      for (r2.sort(Pu), s2 = 0; s2 < r2.length; s2++) n3 = Lu(r2[s2], n3);
      return n3;
    })(t2, e2, s, n2)), t2.length > 80 * n2) {
      o = c = t2[0], l = h = t2[1];
      for (let e3 = n2; e3 < r; e3 += n2) u2 = t2[e3], d2 = t2[e3 + 1], u2 < o && (o = u2), d2 < l && (l = d2), u2 > c && (c = u2), d2 > h && (h = d2);
      p2 = Math.max(c - o, h - l), p2 = 0 !== p2 ? 32767 / p2 : 0;
    }
    return Eu(s, a, n2, o, l, p2, 0), a;
  };
  function Tu(t2, e2, n2, i, r) {
    let s, a;
    if (r === (function(t3, e3, n3, i2) {
      let r2 = 0;
      for (let s2 = e3, a2 = n3 - i2; s2 < n3; s2 += i2) r2 += (t3[a2] - t3[s2]) * (t3[s2 + 1] + t3[a2 + 1]), a2 = s2;
      return r2;
    })(t2, e2, n2, i) > 0) for (s = e2; s < n2; s += i) a = Xu(s, t2[s], t2[s + 1], a);
    else for (s = n2 - i; s >= e2; s -= i) a = Xu(s, t2[s], t2[s + 1], a);
    return a && zu(a, a.next) && (ju(a), a = a.next), a;
  }
  function wu(t2, e2) {
    if (!t2) return t2;
    e2 || (e2 = t2);
    let n2, i = t2;
    do {
      if (n2 = false, i.steiner || !zu(i, i.next) && 0 !== Bu(i.prev, i, i.next)) i = i.next;
      else {
        if (ju(i), i = e2 = i.prev, i === i.next) break;
        n2 = true;
      }
    } while (n2 || i !== e2);
    return e2;
  }
  function Eu(t2, e2, n2, i, r, s, a) {
    if (!t2) return;
    !a && s && (function(t3, e3, n3, i2) {
      let r2 = t3;
      do {
        0 === r2.z && (r2.z = Du(r2.x, r2.y, e3, n3, i2)), r2.prevZ = r2.prev, r2.nextZ = r2.next, r2 = r2.next;
      } while (r2 !== t3);
      r2.prevZ.nextZ = null, r2.prevZ = null, (function(t4) {
        let e4, n4, i3, r3, s2, a2, o2, l2, c2 = 1;
        do {
          for (n4 = t4, t4 = null, s2 = null, a2 = 0; n4; ) {
            for (a2++, i3 = n4, o2 = 0, e4 = 0; e4 < c2 && (o2++, i3 = i3.nextZ, i3); e4++) ;
            for (l2 = c2; o2 > 0 || l2 > 0 && i3; ) 0 !== o2 && (0 === l2 || !i3 || n4.z <= i3.z) ? (r3 = n4, n4 = n4.nextZ, o2--) : (r3 = i3, i3 = i3.nextZ, l2--), s2 ? s2.nextZ = r3 : t4 = r3, r3.prevZ = s2, s2 = r3;
            n4 = i3;
          }
          s2.nextZ = null, c2 *= 2;
        } while (a2 > 1);
      })(r2);
    })(t2, i, r, s);
    let o, l, c = t2;
    for (; t2.prev !== t2.next; ) if (o = t2.prev, l = t2.next, s ? Ru(t2, i, r, s) : Au(t2)) e2.push(o.i / n2 | 0), e2.push(t2.i / n2 | 0), e2.push(l.i / n2 | 0), ju(t2), t2 = l.next, c = l.next;
    else if ((t2 = l) === c) {
      a ? 1 === a ? Eu(t2 = Cu(wu(t2), e2, n2), e2, n2, i, r, s, 2) : 2 === a && Iu(t2, e2, n2, i, r, s) : Eu(wu(t2), e2, n2, i, r, s, 1);
      break;
    }
  }
  function Au(t2) {
    const e2 = t2.prev, n2 = t2, i = t2.next;
    if (Bu(e2, n2, i) >= 0) return false;
    const r = e2.x, s = n2.x, a = i.x, o = e2.y, l = n2.y, c = i.y, h = r < s ? r < a ? r : a : s < a ? s : a, u2 = o < l ? o < c ? o : c : l < c ? l : c, d2 = r > s ? r > a ? r : a : s > a ? s : a, p2 = o > l ? o > c ? o : c : l > c ? l : c;
    let m = i.next;
    for (; m !== e2; ) {
      if (m.x >= h && m.x <= d2 && m.y >= u2 && m.y <= p2 && Ou(r, o, s, l, a, c, m.x, m.y) && Bu(m.prev, m, m.next) >= 0) return false;
      m = m.next;
    }
    return true;
  }
  function Ru(t2, e2, n2, i) {
    const r = t2.prev, s = t2, a = t2.next;
    if (Bu(r, s, a) >= 0) return false;
    const o = r.x, l = s.x, c = a.x, h = r.y, u2 = s.y, d2 = a.y, p2 = o < l ? o < c ? o : c : l < c ? l : c, m = h < u2 ? h < d2 ? h : d2 : u2 < d2 ? u2 : d2, f = o > l ? o > c ? o : c : l > c ? l : c, g2 = h > u2 ? h > d2 ? h : d2 : u2 > d2 ? u2 : d2, v = Du(p2, m, e2, n2, i), _ = Du(f, g2, e2, n2, i);
    let x = t2.prevZ, y2 = t2.nextZ;
    for (; x && x.z >= v && y2 && y2.z <= _; ) {
      if (x.x >= p2 && x.x <= f && x.y >= m && x.y <= g2 && x !== r && x !== a && Ou(o, h, l, u2, c, d2, x.x, x.y) && Bu(x.prev, x, x.next) >= 0) return false;
      if (x = x.prevZ, y2.x >= p2 && y2.x <= f && y2.y >= m && y2.y <= g2 && y2 !== r && y2 !== a && Ou(o, h, l, u2, c, d2, y2.x, y2.y) && Bu(y2.prev, y2, y2.next) >= 0) return false;
      y2 = y2.nextZ;
    }
    for (; x && x.z >= v; ) {
      if (x.x >= p2 && x.x <= f && x.y >= m && x.y <= g2 && x !== r && x !== a && Ou(o, h, l, u2, c, d2, x.x, x.y) && Bu(x.prev, x, x.next) >= 0) return false;
      x = x.prevZ;
    }
    for (; y2 && y2.z <= _; ) {
      if (y2.x >= p2 && y2.x <= f && y2.y >= m && y2.y <= g2 && y2 !== r && y2 !== a && Ou(o, h, l, u2, c, d2, y2.x, y2.y) && Bu(y2.prev, y2, y2.next) >= 0) return false;
      y2 = y2.nextZ;
    }
    return true;
  }
  function Cu(t2, e2, n2) {
    let i = t2;
    do {
      const r = i.prev, s = i.next.next;
      !zu(r, s) && ku(r, i, i.next, s) && Gu(r, s) && Gu(s, r) && (e2.push(r.i / n2 | 0), e2.push(i.i / n2 | 0), e2.push(s.i / n2 | 0), ju(i), ju(i.next), i = t2 = s), i = i.next;
    } while (i !== t2);
    return wu(i);
  }
  function Iu(t2, e2, n2, i, r, s) {
    let a = t2;
    do {
      let t3 = a.next.next;
      for (; t3 !== a.prev; ) {
        if (a.i !== t3.i && Fu(a, t3)) {
          let o = Wu(a, t3);
          return a = wu(a, a.next), o = wu(o, o.next), Eu(a, e2, n2, i, r, s, 0), void Eu(o, e2, n2, i, r, s, 0);
        }
        t3 = t3.next;
      }
      a = a.next;
    } while (a !== t2);
  }
  function Pu(t2, e2) {
    return t2.x - e2.x;
  }
  function Lu(t2, e2) {
    const n2 = (function(t3, e3) {
      let n3, i2 = e3, r = -1 / 0;
      const s = t3.x, a = t3.y;
      do {
        if (a <= i2.y && a >= i2.next.y && i2.next.y !== i2.y) {
          const t4 = i2.x + (a - i2.y) * (i2.next.x - i2.x) / (i2.next.y - i2.y);
          if (t4 <= s && t4 > r && (r = t4, n3 = i2.x < i2.next.x ? i2 : i2.next, t4 === s)) return n3;
        }
        i2 = i2.next;
      } while (i2 !== e3);
      if (!n3) return null;
      const o = n3, l = n3.x, c = n3.y;
      let h, u2 = 1 / 0;
      i2 = n3;
      do {
        s >= i2.x && i2.x >= l && s !== i2.x && Ou(a < c ? s : r, a, l, c, a < c ? r : s, a, i2.x, i2.y) && (h = Math.abs(a - i2.y) / (s - i2.x), Gu(i2, t3) && (h < u2 || h === u2 && (i2.x > n3.x || i2.x === n3.x && Uu(n3, i2))) && (n3 = i2, u2 = h)), i2 = i2.next;
      } while (i2 !== o);
      return n3;
    })(t2, e2);
    if (!n2) return e2;
    const i = Wu(n2, t2);
    return wu(i, i.next), wu(n2, n2.next);
  }
  function Uu(t2, e2) {
    return Bu(t2.prev, t2, e2.prev) < 0 && Bu(e2.next, t2, t2.next) < 0;
  }
  function Du(t2, e2, n2, i, r) {
    return (t2 = 1431655765 & ((t2 = 858993459 & ((t2 = 252645135 & ((t2 = 16711935 & ((t2 = (t2 - n2) * r | 0) | t2 << 8)) | t2 << 4)) | t2 << 2)) | t2 << 1)) | (e2 = 1431655765 & ((e2 = 858993459 & ((e2 = 252645135 & ((e2 = 16711935 & ((e2 = (e2 - i) * r | 0) | e2 << 8)) | e2 << 4)) | e2 << 2)) | e2 << 1)) << 1;
  }
  function Nu(t2) {
    let e2 = t2, n2 = t2;
    do {
      (e2.x < n2.x || e2.x === n2.x && e2.y < n2.y) && (n2 = e2), e2 = e2.next;
    } while (e2 !== t2);
    return n2;
  }
  function Ou(t2, e2, n2, i, r, s, a, o) {
    return (r - a) * (e2 - o) >= (t2 - a) * (s - o) && (t2 - a) * (i - o) >= (n2 - a) * (e2 - o) && (n2 - a) * (s - o) >= (r - a) * (i - o);
  }
  function Fu(t2, e2) {
    return t2.next.i !== e2.i && t2.prev.i !== e2.i && !(function(t3, e3) {
      let n2 = t3;
      do {
        if (n2.i !== t3.i && n2.next.i !== t3.i && n2.i !== e3.i && n2.next.i !== e3.i && ku(n2, n2.next, t3, e3)) return true;
        n2 = n2.next;
      } while (n2 !== t3);
      return false;
    })(t2, e2) && (Gu(t2, e2) && Gu(e2, t2) && (function(t3, e3) {
      let n2 = t3, i = false;
      const r = (t3.x + e3.x) / 2, s = (t3.y + e3.y) / 2;
      do {
        n2.y > s != n2.next.y > s && n2.next.y !== n2.y && r < (n2.next.x - n2.x) * (s - n2.y) / (n2.next.y - n2.y) + n2.x && (i = !i), n2 = n2.next;
      } while (n2 !== t3);
      return i;
    })(t2, e2) && (Bu(t2.prev, t2, e2.prev) || Bu(t2, e2.prev, e2)) || zu(t2, e2) && Bu(t2.prev, t2, t2.next) > 0 && Bu(e2.prev, e2, e2.next) > 0);
  }
  function Bu(t2, e2, n2) {
    return (e2.y - t2.y) * (n2.x - e2.x) - (e2.x - t2.x) * (n2.y - e2.y);
  }
  function zu(t2, e2) {
    return t2.x === e2.x && t2.y === e2.y;
  }
  function ku(t2, e2, n2, i) {
    const r = Hu(Bu(t2, e2, n2)), s = Hu(Bu(t2, e2, i)), a = Hu(Bu(n2, i, t2)), o = Hu(Bu(n2, i, e2));
    return r !== s && a !== o || (!(0 !== r || !Vu(t2, n2, e2)) || (!(0 !== s || !Vu(t2, i, e2)) || (!(0 !== a || !Vu(n2, t2, i)) || !(0 !== o || !Vu(n2, e2, i)))));
  }
  function Vu(t2, e2, n2) {
    return e2.x <= Math.max(t2.x, n2.x) && e2.x >= Math.min(t2.x, n2.x) && e2.y <= Math.max(t2.y, n2.y) && e2.y >= Math.min(t2.y, n2.y);
  }
  function Hu(t2) {
    return t2 > 0 ? 1 : t2 < 0 ? -1 : 0;
  }
  function Gu(t2, e2) {
    return Bu(t2.prev, t2, t2.next) < 0 ? Bu(t2, e2, t2.next) >= 0 && Bu(t2, t2.prev, e2) >= 0 : Bu(t2, e2, t2.prev) < 0 || Bu(t2, t2.next, e2) < 0;
  }
  function Wu(t2, e2) {
    const n2 = new qu(t2.i, t2.x, t2.y), i = new qu(e2.i, e2.x, e2.y), r = t2.next, s = e2.prev;
    return t2.next = e2, e2.prev = t2, n2.next = r, r.prev = n2, i.next = n2, n2.prev = i, s.next = i, i.prev = s, i;
  }
  function Xu(t2, e2, n2, i) {
    const r = new qu(t2, e2, n2);
    return i ? (r.next = i.next, r.prev = i, i.next.prev = r, i.next = r) : (r.prev = r, r.next = r), r;
  }
  function ju(t2) {
    t2.next.prev = t2.prev, t2.prev.next = t2.next, t2.prevZ && (t2.prevZ.nextZ = t2.nextZ), t2.nextZ && (t2.nextZ.prevZ = t2.prevZ);
  }
  function qu(t2, e2, n2) {
    this.i = t2, this.x = e2, this.y = n2, this.prev = null, this.next = null, this.z = 0, this.prevZ = null, this.nextZ = null, this.steiner = false;
  }
  var Yu = class _Yu {
    static area(t2) {
      const e2 = t2.length;
      let n2 = 0;
      for (let i = e2 - 1, r = 0; r < e2; i = r++) n2 += t2[i].x * t2[r].y - t2[r].x * t2[i].y;
      return 0.5 * n2;
    }
    static isClockWise(t2) {
      return _Yu.area(t2) < 0;
    }
    static triangulateShape(t2, e2) {
      const n2 = [], i = [], r = [];
      Zu(t2), Ju(n2, t2);
      let s = t2.length;
      e2.forEach(Zu);
      for (let t3 = 0; t3 < e2.length; t3++) i.push(s), s += e2[t3].length, Ju(n2, e2[t3]);
      const a = bu(n2, i);
      for (let t3 = 0; t3 < a.length; t3 += 3) r.push(a.slice(t3, t3 + 3));
      return r;
    }
  };
  function Zu(t2) {
    const e2 = t2.length;
    e2 > 2 && t2[e2 - 1].equals(t2[0]) && t2.pop();
  }
  function Ju(t2, e2) {
    for (let n2 = 0; n2 < e2.length; n2++) t2.push(e2[n2].x), t2.push(e2[n2].y);
  }
  var Ku = class _Ku extends Es {
    constructor(t2 = new Su([new Jn(0.5, 0.5), new Jn(-0.5, 0.5), new Jn(-0.5, -0.5), new Jn(0.5, -0.5)]), e2 = {}) {
      super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: t2, options: e2 }, t2 = Array.isArray(t2) ? t2 : [t2];
      const n2 = this, i = [], r = [];
      for (let e3 = 0, n3 = t2.length; e3 < n3; e3++) {
        s(t2[e3]);
      }
      function s(t3) {
        const s2 = [], a = void 0 !== e2.curveSegments ? e2.curveSegments : 12, o = void 0 !== e2.steps ? e2.steps : 1, l = void 0 !== e2.depth ? e2.depth : 1;
        let c = void 0 === e2.bevelEnabled || e2.bevelEnabled, h = void 0 !== e2.bevelThickness ? e2.bevelThickness : 0.2, u2 = void 0 !== e2.bevelSize ? e2.bevelSize : h - 0.1, d2 = void 0 !== e2.bevelOffset ? e2.bevelOffset : 0, p2 = void 0 !== e2.bevelSegments ? e2.bevelSegments : 3;
        const m = e2.extrudePath, f = void 0 !== e2.UVGenerator ? e2.UVGenerator : $u;
        let g2, v, _, x, y2, M3 = false;
        m && (g2 = m.getSpacedPoints(o), M3 = true, c = false, v = m.computeFrenetFrames(o, false), _ = new Ci(), x = new Ci(), y2 = new Ci()), c || (p2 = 0, h = 0, u2 = 0, d2 = 0);
        const S3 = t3.extractPoints(a);
        let b = S3.shape;
        const T = S3.holes;
        if (!Yu.isClockWise(b)) {
          b = b.reverse();
          for (let t4 = 0, e3 = T.length; t4 < e3; t4++) {
            const e4 = T[t4];
            Yu.isClockWise(e4) && (T[t4] = e4.reverse());
          }
        }
        const w2 = Yu.triangulateShape(b, T), E2 = b;
        for (let t4 = 0, e3 = T.length; t4 < e3; t4++) {
          const e4 = T[t4];
          b = b.concat(e4);
        }
        function A2(t4, e3, n3) {
          return e3 || console.error("THREE.ExtrudeGeometry: vec does not exist"), t4.clone().addScaledVector(e3, n3);
        }
        const R2 = b.length, C3 = w2.length;
        function I2(t4, e3, n3) {
          let i2, r2, s3;
          const a2 = t4.x - e3.x, o2 = t4.y - e3.y, l2 = n3.x - t4.x, c2 = n3.y - t4.y, h2 = a2 * a2 + o2 * o2, u3 = a2 * c2 - o2 * l2;
          if (Math.abs(u3) > Number.EPSILON) {
            const u4 = Math.sqrt(h2), d3 = Math.sqrt(l2 * l2 + c2 * c2), p3 = e3.x - o2 / u4, m2 = e3.y + a2 / u4, f2 = ((n3.x - c2 / d3 - p3) * c2 - (n3.y + l2 / d3 - m2) * l2) / (a2 * c2 - o2 * l2);
            i2 = p3 + a2 * f2 - t4.x, r2 = m2 + o2 * f2 - t4.y;
            const g3 = i2 * i2 + r2 * r2;
            if (g3 <= 2) return new Jn(i2, r2);
            s3 = Math.sqrt(g3 / 2);
          } else {
            let t5 = false;
            a2 > Number.EPSILON ? l2 > Number.EPSILON && (t5 = true) : a2 < -Number.EPSILON ? l2 < -Number.EPSILON && (t5 = true) : Math.sign(o2) === Math.sign(c2) && (t5 = true), t5 ? (i2 = -o2, r2 = a2, s3 = Math.sqrt(h2)) : (i2 = a2, r2 = o2, s3 = Math.sqrt(h2 / 2));
          }
          return new Jn(i2 / s3, r2 / s3);
        }
        const P2 = [];
        for (let t4 = 0, e3 = E2.length, n3 = e3 - 1, i2 = t4 + 1; t4 < e3; t4++, n3++, i2++) n3 === e3 && (n3 = 0), i2 === e3 && (i2 = 0), P2[t4] = I2(E2[t4], E2[n3], E2[i2]);
        const L2 = [];
        let U2, D2 = P2.concat();
        for (let t4 = 0, e3 = T.length; t4 < e3; t4++) {
          const e4 = T[t4];
          U2 = [];
          for (let t5 = 0, n3 = e4.length, i2 = n3 - 1, r2 = t5 + 1; t5 < n3; t5++, i2++, r2++) i2 === n3 && (i2 = 0), r2 === n3 && (r2 = 0), U2[t5] = I2(e4[t5], e4[i2], e4[r2]);
          L2.push(U2), D2 = D2.concat(U2);
        }
        for (let t4 = 0; t4 < p2; t4++) {
          const e3 = t4 / p2, n3 = h * Math.cos(e3 * Math.PI / 2), i2 = u2 * Math.sin(e3 * Math.PI / 2) + d2;
          for (let t5 = 0, e4 = E2.length; t5 < e4; t5++) {
            const e5 = A2(E2[t5], P2[t5], i2);
            F2(e5.x, e5.y, -n3);
          }
          for (let t5 = 0, e4 = T.length; t5 < e4; t5++) {
            const e5 = T[t5];
            U2 = L2[t5];
            for (let t6 = 0, r2 = e5.length; t6 < r2; t6++) {
              const r3 = A2(e5[t6], U2[t6], i2);
              F2(r3.x, r3.y, -n3);
            }
          }
        }
        const N2 = u2 + d2;
        for (let t4 = 0; t4 < R2; t4++) {
          const e3 = c ? A2(b[t4], D2[t4], N2) : b[t4];
          M3 ? (x.copy(v.normals[0]).multiplyScalar(e3.x), _.copy(v.binormals[0]).multiplyScalar(e3.y), y2.copy(g2[0]).add(x).add(_), F2(y2.x, y2.y, y2.z)) : F2(e3.x, e3.y, 0);
        }
        for (let t4 = 1; t4 <= o; t4++) for (let e3 = 0; e3 < R2; e3++) {
          const n3 = c ? A2(b[e3], D2[e3], N2) : b[e3];
          M3 ? (x.copy(v.normals[t4]).multiplyScalar(n3.x), _.copy(v.binormals[t4]).multiplyScalar(n3.y), y2.copy(g2[t4]).add(x).add(_), F2(y2.x, y2.y, y2.z)) : F2(n3.x, n3.y, l / o * t4);
        }
        for (let t4 = p2 - 1; t4 >= 0; t4--) {
          const e3 = t4 / p2, n3 = h * Math.cos(e3 * Math.PI / 2), i2 = u2 * Math.sin(e3 * Math.PI / 2) + d2;
          for (let t5 = 0, e4 = E2.length; t5 < e4; t5++) {
            const e5 = A2(E2[t5], P2[t5], i2);
            F2(e5.x, e5.y, l + n3);
          }
          for (let t5 = 0, e4 = T.length; t5 < e4; t5++) {
            const e5 = T[t5];
            U2 = L2[t5];
            for (let t6 = 0, r2 = e5.length; t6 < r2; t6++) {
              const r3 = A2(e5[t6], U2[t6], i2);
              M3 ? F2(r3.x, r3.y + g2[o - 1].y, g2[o - 1].x + n3) : F2(r3.x, r3.y, l + n3);
            }
          }
        }
        function O2(t4, e3) {
          let n3 = t4.length;
          for (; --n3 >= 0; ) {
            const i2 = n3;
            let r2 = n3 - 1;
            r2 < 0 && (r2 = t4.length - 1);
            for (let t5 = 0, n4 = o + 2 * p2; t5 < n4; t5++) {
              const n5 = R2 * t5, s3 = R2 * (t5 + 1);
              z2(e3 + i2 + n5, e3 + r2 + n5, e3 + r2 + s3, e3 + i2 + s3);
            }
          }
        }
        function F2(t4, e3, n3) {
          s2.push(t4), s2.push(e3), s2.push(n3);
        }
        function B3(t4, e3, r2) {
          k2(t4), k2(e3), k2(r2);
          const s3 = i.length / 3, a2 = f.generateTopUV(n2, i, s3 - 3, s3 - 2, s3 - 1);
          V2(a2[0]), V2(a2[1]), V2(a2[2]);
        }
        function z2(t4, e3, r2, s3) {
          k2(t4), k2(e3), k2(s3), k2(e3), k2(r2), k2(s3);
          const a2 = i.length / 3, o2 = f.generateSideWallUV(n2, i, a2 - 6, a2 - 3, a2 - 2, a2 - 1);
          V2(o2[0]), V2(o2[1]), V2(o2[3]), V2(o2[1]), V2(o2[2]), V2(o2[3]);
        }
        function k2(t4) {
          i.push(s2[3 * t4 + 0]), i.push(s2[3 * t4 + 1]), i.push(s2[3 * t4 + 2]);
        }
        function V2(t4) {
          r.push(t4.x), r.push(t4.y);
        }
        !(function() {
          const t4 = i.length / 3;
          if (c) {
            let t5 = 0, e3 = R2 * t5;
            for (let t6 = 0; t6 < C3; t6++) {
              const n3 = w2[t6];
              B3(n3[2] + e3, n3[1] + e3, n3[0] + e3);
            }
            t5 = o + 2 * p2, e3 = R2 * t5;
            for (let t6 = 0; t6 < C3; t6++) {
              const n3 = w2[t6];
              B3(n3[0] + e3, n3[1] + e3, n3[2] + e3);
            }
          } else {
            for (let t5 = 0; t5 < C3; t5++) {
              const e3 = w2[t5];
              B3(e3[2], e3[1], e3[0]);
            }
            for (let t5 = 0; t5 < C3; t5++) {
              const e3 = w2[t5];
              B3(e3[0] + R2 * o, e3[1] + R2 * o, e3[2] + R2 * o);
            }
          }
          n2.addGroup(t4, i.length / 3 - t4, 0);
        })(), (function() {
          const t4 = i.length / 3;
          let e3 = 0;
          O2(E2, e3), e3 += E2.length;
          for (let t5 = 0, n3 = T.length; t5 < n3; t5++) {
            const n4 = T[t5];
            O2(n4, e3), e3 += n4.length;
          }
          n2.addGroup(t4, i.length / 3 - t4, 1);
        })();
      }
      this.setAttribute("position", new _s(i, 3)), this.setAttribute("uv", new _s(r, 2)), this.computeVertexNormals();
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
    toJSON() {
      const t2 = super.toJSON();
      return (function(t3, e2, n2) {
        if (n2.shapes = [], Array.isArray(t3)) for (let e3 = 0, i = t3.length; e3 < i; e3++) {
          const i2 = t3[e3];
          n2.shapes.push(i2.uuid);
        }
        else n2.shapes.push(t3.uuid);
        n2.options = Object.assign({}, e2), void 0 !== e2.extrudePath && (n2.options.extrudePath = e2.extrudePath.toJSON());
        return n2;
      })(this.parameters.shapes, this.parameters.options, t2);
    }
    static fromJSON(t2, e2) {
      const n2 = [];
      for (let i2 = 0, r = t2.shapes.length; i2 < r; i2++) {
        const r2 = e2[t2.shapes[i2]];
        n2.push(r2);
      }
      const i = t2.options.extrudePath;
      return void 0 !== i && (t2.options.extrudePath = new ou[i.type]().fromJSON(i)), new _Ku(n2, t2.options);
    }
  };
  var $u = { generateTopUV: function(t2, e2, n2, i, r) {
    const s = e2[3 * n2], a = e2[3 * n2 + 1], o = e2[3 * i], l = e2[3 * i + 1], c = e2[3 * r], h = e2[3 * r + 1];
    return [new Jn(s, a), new Jn(o, l), new Jn(c, h)];
  }, generateSideWallUV: function(t2, e2, n2, i, r, s) {
    const a = e2[3 * n2], o = e2[3 * n2 + 1], l = e2[3 * n2 + 2], c = e2[3 * i], h = e2[3 * i + 1], u2 = e2[3 * i + 2], d2 = e2[3 * r], p2 = e2[3 * r + 1], m = e2[3 * r + 2], f = e2[3 * s], g2 = e2[3 * s + 1], v = e2[3 * s + 2];
    return Math.abs(o - h) < Math.abs(a - c) ? [new Jn(a, 1 - l), new Jn(c, 1 - u2), new Jn(d2, 1 - m), new Jn(f, 1 - v)] : [new Jn(o, 1 - l), new Jn(h, 1 - u2), new Jn(p2, 1 - m), new Jn(g2, 1 - v)];
  } };
  var Qu = class _Qu extends fu {
    constructor(t2 = 1, e2 = 0) {
      const n2 = (1 + Math.sqrt(5)) / 2;
      super([-1, n2, 0, 1, n2, 0, -1, -n2, 0, 1, -n2, 0, 0, -1, n2, 0, 1, n2, 0, -1, -n2, 0, 1, -n2, n2, 0, -1, n2, 0, 1, -n2, 0, -1, -n2, 0, 1], [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1], t2, e2), this.type = "IcosahedronGeometry", this.parameters = { radius: t2, detail: e2 };
    }
    static fromJSON(t2) {
      return new _Qu(t2.radius, t2.detail);
    }
  };
  var td = class _td extends fu {
    constructor(t2 = 1, e2 = 0) {
      super([1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2], t2, e2), this.type = "OctahedronGeometry", this.parameters = { radius: t2, detail: e2 };
    }
    static fromJSON(t2) {
      return new _td(t2.radius, t2.detail);
    }
  };
  var ed = class _ed extends Es {
    constructor(t2 = 0.5, e2 = 1, n2 = 32, i = 1, r = 0, s = 2 * Math.PI) {
      super(), this.type = "RingGeometry", this.parameters = { innerRadius: t2, outerRadius: e2, thetaSegments: n2, phiSegments: i, thetaStart: r, thetaLength: s }, n2 = Math.max(3, n2);
      const a = [], o = [], l = [], c = [];
      let h = t2;
      const u2 = (e2 - t2) / (i = Math.max(1, i)), d2 = new Ci(), p2 = new Jn();
      for (let t3 = 0; t3 <= i; t3++) {
        for (let t4 = 0; t4 <= n2; t4++) {
          const i2 = r + t4 / n2 * s;
          d2.x = h * Math.cos(i2), d2.y = h * Math.sin(i2), o.push(d2.x, d2.y, d2.z), l.push(0, 0, 1), p2.x = (d2.x / e2 + 1) / 2, p2.y = (d2.y / e2 + 1) / 2, c.push(p2.x, p2.y);
        }
        h += u2;
      }
      for (let t3 = 0; t3 < i; t3++) {
        const e3 = t3 * (n2 + 1);
        for (let t4 = 0; t4 < n2; t4++) {
          const i2 = t4 + e3, r2 = i2, s2 = i2 + n2 + 1, o2 = i2 + n2 + 2, l2 = i2 + 1;
          a.push(r2, s2, l2), a.push(s2, o2, l2);
        }
      }
      this.setIndex(a), this.setAttribute("position", new _s(o, 3)), this.setAttribute("normal", new _s(l, 3)), this.setAttribute("uv", new _s(c, 2));
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
    static fromJSON(t2) {
      return new _ed(t2.innerRadius, t2.outerRadius, t2.thetaSegments, t2.phiSegments, t2.thetaStart, t2.thetaLength);
    }
  };
  var nd = class _nd extends Es {
    constructor(t2 = new Su([new Jn(0, 0.5), new Jn(-0.5, -0.5), new Jn(0.5, -0.5)]), e2 = 12) {
      super(), this.type = "ShapeGeometry", this.parameters = { shapes: t2, curveSegments: e2 };
      const n2 = [], i = [], r = [], s = [];
      let a = 0, o = 0;
      if (false === Array.isArray(t2)) l(t2);
      else for (let e3 = 0; e3 < t2.length; e3++) l(t2[e3]), this.addGroup(a, o, e3), a += o, o = 0;
      function l(t3) {
        const a2 = i.length / 3, l2 = t3.extractPoints(e2);
        let c = l2.shape;
        const h = l2.holes;
        false === Yu.isClockWise(c) && (c = c.reverse());
        for (let t4 = 0, e3 = h.length; t4 < e3; t4++) {
          const e4 = h[t4];
          true === Yu.isClockWise(e4) && (h[t4] = e4.reverse());
        }
        const u2 = Yu.triangulateShape(c, h);
        for (let t4 = 0, e3 = h.length; t4 < e3; t4++) {
          const e4 = h[t4];
          c = c.concat(e4);
        }
        for (let t4 = 0, e3 = c.length; t4 < e3; t4++) {
          const e4 = c[t4];
          i.push(e4.x, e4.y, 0), r.push(0, 0, 1), s.push(e4.x, e4.y);
        }
        for (let t4 = 0, e3 = u2.length; t4 < e3; t4++) {
          const e4 = u2[t4], i2 = e4[0] + a2, r2 = e4[1] + a2, s2 = e4[2] + a2;
          n2.push(i2, r2, s2), o += 3;
        }
      }
      this.setIndex(n2), this.setAttribute("position", new _s(i, 3)), this.setAttribute("normal", new _s(r, 3)), this.setAttribute("uv", new _s(s, 2));
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
    toJSON() {
      const t2 = super.toJSON();
      return (function(t3, e2) {
        if (e2.shapes = [], Array.isArray(t3)) for (let n2 = 0, i = t3.length; n2 < i; n2++) {
          const i2 = t3[n2];
          e2.shapes.push(i2.uuid);
        }
        else e2.shapes.push(t3.uuid);
        return e2;
      })(this.parameters.shapes, t2);
    }
    static fromJSON(t2, e2) {
      const n2 = [];
      for (let i = 0, r = t2.shapes.length; i < r; i++) {
        const r2 = e2[t2.shapes[i]];
        n2.push(r2);
      }
      return new _nd(n2, t2.curveSegments);
    }
  };
  var id = class _id extends Es {
    constructor(t2 = 1, e2 = 32, n2 = 16, i = 0, r = 2 * Math.PI, s = 0, a = Math.PI) {
      super(), this.type = "SphereGeometry", this.parameters = { radius: t2, widthSegments: e2, heightSegments: n2, phiStart: i, phiLength: r, thetaStart: s, thetaLength: a }, e2 = Math.max(3, Math.floor(e2)), n2 = Math.max(2, Math.floor(n2));
      const o = Math.min(s + a, Math.PI);
      let l = 0;
      const c = [], h = new Ci(), u2 = new Ci(), d2 = [], p2 = [], m = [], f = [];
      for (let d3 = 0; d3 <= n2; d3++) {
        const g2 = [], v = d3 / n2;
        let _ = 0;
        0 === d3 && 0 === s ? _ = 0.5 / e2 : d3 === n2 && o === Math.PI && (_ = -0.5 / e2);
        for (let n3 = 0; n3 <= e2; n3++) {
          const o2 = n3 / e2;
          h.x = -t2 * Math.cos(i + o2 * r) * Math.sin(s + v * a), h.y = t2 * Math.cos(s + v * a), h.z = t2 * Math.sin(i + o2 * r) * Math.sin(s + v * a), p2.push(h.x, h.y, h.z), u2.copy(h).normalize(), m.push(u2.x, u2.y, u2.z), f.push(o2 + _, 1 - v), g2.push(l++);
        }
        c.push(g2);
      }
      for (let t3 = 0; t3 < n2; t3++) for (let i2 = 0; i2 < e2; i2++) {
        const e3 = c[t3][i2 + 1], r2 = c[t3][i2], a2 = c[t3 + 1][i2], l2 = c[t3 + 1][i2 + 1];
        (0 !== t3 || s > 0) && d2.push(e3, r2, l2), (t3 !== n2 - 1 || o < Math.PI) && d2.push(r2, a2, l2);
      }
      this.setIndex(d2), this.setAttribute("position", new _s(p2, 3)), this.setAttribute("normal", new _s(m, 3)), this.setAttribute("uv", new _s(f, 2));
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
    static fromJSON(t2) {
      return new _id(t2.radius, t2.widthSegments, t2.heightSegments, t2.phiStart, t2.phiLength, t2.thetaStart, t2.thetaLength);
    }
  };
  var rd = class _rd extends fu {
    constructor(t2 = 1, e2 = 0) {
      super([1, 1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1], [2, 1, 0, 0, 3, 2, 1, 3, 0, 2, 3, 1], t2, e2), this.type = "TetrahedronGeometry", this.parameters = { radius: t2, detail: e2 };
    }
    static fromJSON(t2) {
      return new _rd(t2.radius, t2.detail);
    }
  };
  var sd = class _sd extends Es {
    constructor(t2 = 1, e2 = 0.4, n2 = 12, i = 48, r = 2 * Math.PI) {
      super(), this.type = "TorusGeometry", this.parameters = { radius: t2, tube: e2, radialSegments: n2, tubularSegments: i, arc: r }, n2 = Math.floor(n2), i = Math.floor(i);
      const s = [], a = [], o = [], l = [], c = new Ci(), h = new Ci(), u2 = new Ci();
      for (let s2 = 0; s2 <= n2; s2++) for (let d2 = 0; d2 <= i; d2++) {
        const p2 = d2 / i * r, m = s2 / n2 * Math.PI * 2;
        h.x = (t2 + e2 * Math.cos(m)) * Math.cos(p2), h.y = (t2 + e2 * Math.cos(m)) * Math.sin(p2), h.z = e2 * Math.sin(m), a.push(h.x, h.y, h.z), c.x = t2 * Math.cos(p2), c.y = t2 * Math.sin(p2), u2.subVectors(h, c).normalize(), o.push(u2.x, u2.y, u2.z), l.push(d2 / i), l.push(s2 / n2);
      }
      for (let t3 = 1; t3 <= n2; t3++) for (let e3 = 1; e3 <= i; e3++) {
        const n3 = (i + 1) * t3 + e3 - 1, r2 = (i + 1) * (t3 - 1) + e3 - 1, a2 = (i + 1) * (t3 - 1) + e3, o2 = (i + 1) * t3 + e3;
        s.push(n3, r2, o2), s.push(r2, a2, o2);
      }
      this.setIndex(s), this.setAttribute("position", new _s(a, 3)), this.setAttribute("normal", new _s(o, 3)), this.setAttribute("uv", new _s(l, 2));
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
    static fromJSON(t2) {
      return new _sd(t2.radius, t2.tube, t2.radialSegments, t2.tubularSegments, t2.arc);
    }
  };
  var ad = class _ad extends Es {
    constructor(t2 = 1, e2 = 0.4, n2 = 64, i = 8, r = 2, s = 3) {
      super(), this.type = "TorusKnotGeometry", this.parameters = { radius: t2, tube: e2, tubularSegments: n2, radialSegments: i, p: r, q: s }, n2 = Math.floor(n2), i = Math.floor(i);
      const a = [], o = [], l = [], c = [], h = new Ci(), u2 = new Ci(), d2 = new Ci(), p2 = new Ci(), m = new Ci(), f = new Ci(), g2 = new Ci();
      for (let a2 = 0; a2 <= n2; ++a2) {
        const _ = a2 / n2 * r * Math.PI * 2;
        v(_, r, s, t2, d2), v(_ + 0.01, r, s, t2, p2), f.subVectors(p2, d2), g2.addVectors(p2, d2), m.crossVectors(f, g2), g2.crossVectors(m, f), m.normalize(), g2.normalize();
        for (let t3 = 0; t3 <= i; ++t3) {
          const r2 = t3 / i * Math.PI * 2, s2 = -e2 * Math.cos(r2), p3 = e2 * Math.sin(r2);
          h.x = d2.x + (s2 * g2.x + p3 * m.x), h.y = d2.y + (s2 * g2.y + p3 * m.y), h.z = d2.z + (s2 * g2.z + p3 * m.z), o.push(h.x, h.y, h.z), u2.subVectors(h, d2).normalize(), l.push(u2.x, u2.y, u2.z), c.push(a2 / n2), c.push(t3 / i);
        }
      }
      for (let t3 = 1; t3 <= n2; t3++) for (let e3 = 1; e3 <= i; e3++) {
        const n3 = (i + 1) * (t3 - 1) + (e3 - 1), r2 = (i + 1) * t3 + (e3 - 1), s2 = (i + 1) * t3 + e3, o2 = (i + 1) * (t3 - 1) + e3;
        a.push(n3, r2, o2), a.push(r2, s2, o2);
      }
      function v(t3, e3, n3, i2, r2) {
        const s2 = Math.cos(t3), a2 = Math.sin(t3), o2 = n3 / e3 * t3, l2 = Math.cos(o2);
        r2.x = i2 * (2 + l2) * 0.5 * s2, r2.y = i2 * (2 + l2) * a2 * 0.5, r2.z = i2 * Math.sin(o2) * 0.5;
      }
      this.setIndex(a), this.setAttribute("position", new _s(o, 3)), this.setAttribute("normal", new _s(l, 3)), this.setAttribute("uv", new _s(c, 2));
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
    static fromJSON(t2) {
      return new _ad(t2.radius, t2.tube, t2.tubularSegments, t2.radialSegments, t2.p, t2.q);
    }
  };
  var od = class _od extends Es {
    constructor(t2 = new su(new Ci(-1, -1, 0), new Ci(-1, 1, 0), new Ci(1, 1, 0)), e2 = 64, n2 = 1, i = 8, r = false) {
      super(), this.type = "TubeGeometry", this.parameters = { path: t2, tubularSegments: e2, radius: n2, radialSegments: i, closed: r };
      const s = t2.computeFrenetFrames(e2, r);
      this.tangents = s.tangents, this.normals = s.normals, this.binormals = s.binormals;
      const a = new Ci(), o = new Ci(), l = new Jn();
      let c = new Ci();
      const h = [], u2 = [], d2 = [], p2 = [];
      function m(r2) {
        c = t2.getPointAt(r2 / e2, c);
        const l2 = s.normals[r2], d3 = s.binormals[r2];
        for (let t3 = 0; t3 <= i; t3++) {
          const e3 = t3 / i * Math.PI * 2, r3 = Math.sin(e3), s2 = -Math.cos(e3);
          o.x = s2 * l2.x + r3 * d3.x, o.y = s2 * l2.y + r3 * d3.y, o.z = s2 * l2.z + r3 * d3.z, o.normalize(), u2.push(o.x, o.y, o.z), a.x = c.x + n2 * o.x, a.y = c.y + n2 * o.y, a.z = c.z + n2 * o.z, h.push(a.x, a.y, a.z);
        }
      }
      !(function() {
        for (let t3 = 0; t3 < e2; t3++) m(t3);
        m(false === r ? e2 : 0), (function() {
          for (let t3 = 0; t3 <= e2; t3++) for (let n3 = 0; n3 <= i; n3++) l.x = t3 / e2, l.y = n3 / i, d2.push(l.x, l.y);
        })(), (function() {
          for (let t3 = 1; t3 <= e2; t3++) for (let e3 = 1; e3 <= i; e3++) {
            const n3 = (i + 1) * (t3 - 1) + (e3 - 1), r2 = (i + 1) * t3 + (e3 - 1), s2 = (i + 1) * t3 + e3, a2 = (i + 1) * (t3 - 1) + e3;
            p2.push(n3, r2, a2), p2.push(r2, s2, a2);
          }
        })();
      })(), this.setIndex(p2), this.setAttribute("position", new _s(h, 3)), this.setAttribute("normal", new _s(u2, 3)), this.setAttribute("uv", new _s(d2, 2));
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
    toJSON() {
      const t2 = super.toJSON();
      return t2.path = this.parameters.path.toJSON(), t2;
    }
    static fromJSON(t2) {
      return new _od(new ou[t2.path.type]().fromJSON(t2.path), t2.tubularSegments, t2.radius, t2.radialSegments, t2.closed);
    }
  };
  var ld = class extends Es {
    constructor(t2 = null) {
      if (super(), this.type = "WireframeGeometry", this.parameters = { geometry: t2 }, null !== t2) {
        const e2 = [], n2 = /* @__PURE__ */ new Set(), i = new Ci(), r = new Ci();
        if (null !== t2.index) {
          const s = t2.attributes.position, a = t2.index;
          let o = t2.groups;
          0 === o.length && (o = [{ start: 0, count: a.count, materialIndex: 0 }]);
          for (let t3 = 0, l = o.length; t3 < l; ++t3) {
            const l2 = o[t3], c = l2.start;
            for (let t4 = c, o2 = c + l2.count; t4 < o2; t4 += 3) for (let o3 = 0; o3 < 3; o3++) {
              const l3 = a.getX(t4 + o3), c2 = a.getX(t4 + (o3 + 1) % 3);
              i.fromBufferAttribute(s, l3), r.fromBufferAttribute(s, c2), true === cd(i, r, n2) && (e2.push(i.x, i.y, i.z), e2.push(r.x, r.y, r.z));
            }
          }
        } else {
          const s = t2.attributes.position;
          for (let t3 = 0, a = s.count / 3; t3 < a; t3++) for (let a2 = 0; a2 < 3; a2++) {
            const o = 3 * t3 + a2, l = 3 * t3 + (a2 + 1) % 3;
            i.fromBufferAttribute(s, o), r.fromBufferAttribute(s, l), true === cd(i, r, n2) && (e2.push(i.x, i.y, i.z), e2.push(r.x, r.y, r.z));
          }
        }
        this.setAttribute("position", new _s(e2, 3));
      }
    }
    copy(t2) {
      return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
    }
  };
  function cd(t2, e2, n2) {
    const i = `${t2.x},${t2.y},${t2.z}-${e2.x},${e2.y},${e2.z}`, r = `${e2.x},${e2.y},${e2.z}-${t2.x},${t2.y},${t2.z}`;
    return true !== n2.has(i) && true !== n2.has(r) && (n2.add(i), n2.add(r), true);
  }
  var hd = Object.freeze({ __proto__: null, BoxGeometry: ks, CapsuleGeometry: uu, CircleGeometry: du, ConeGeometry: mu, CylinderGeometry: pu, DodecahedronGeometry: gu, EdgesGeometry: Mu, ExtrudeGeometry: Ku, IcosahedronGeometry: Qu, LatheGeometry: hu, OctahedronGeometry: td, PlaneGeometry: ha, PolyhedronGeometry: fu, RingGeometry: ed, ShapeGeometry: nd, SphereGeometry: id, TetrahedronGeometry: rd, TorusGeometry: sd, TorusKnotGeometry: ad, TubeGeometry: od, WireframeGeometry: ld });
  var pd = class extends ts {
    static get type() {
      return "MeshStandardMaterial";
    }
    constructor(t2) {
      super(), this.isMeshStandardMaterial = true, this.defines = { STANDARD: "" }, this.color = new Kr(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Kr(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new Jn(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new fr(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(t2);
    }
    copy(t2) {
      return super.copy(t2), this.defines = { STANDARD: "" }, this.color.copy(t2.color), this.roughness = t2.roughness, this.metalness = t2.metalness, this.map = t2.map, this.lightMap = t2.lightMap, this.lightMapIntensity = t2.lightMapIntensity, this.aoMap = t2.aoMap, this.aoMapIntensity = t2.aoMapIntensity, this.emissive.copy(t2.emissive), this.emissiveMap = t2.emissiveMap, this.emissiveIntensity = t2.emissiveIntensity, this.bumpMap = t2.bumpMap, this.bumpScale = t2.bumpScale, this.normalMap = t2.normalMap, this.normalMapType = t2.normalMapType, this.normalScale.copy(t2.normalScale), this.displacementMap = t2.displacementMap, this.displacementScale = t2.displacementScale, this.displacementBias = t2.displacementBias, this.roughnessMap = t2.roughnessMap, this.metalnessMap = t2.metalnessMap, this.alphaMap = t2.alphaMap, this.envMap = t2.envMap, this.envMapRotation.copy(t2.envMapRotation), this.envMapIntensity = t2.envMapIntensity, this.wireframe = t2.wireframe, this.wireframeLinewidth = t2.wireframeLinewidth, this.wireframeLinecap = t2.wireframeLinecap, this.wireframeLinejoin = t2.wireframeLinejoin, this.flatShading = t2.flatShading, this.fog = t2.fog, this;
    }
  };
  function Md(t2, e2, n2) {
    return !t2 || !n2 && t2.constructor === e2 ? t2 : "number" == typeof e2.BYTES_PER_ELEMENT ? new e2(t2) : Array.prototype.slice.call(t2);
  }
  function Sd(t2) {
    return ArrayBuffer.isView(t2) && !(t2 instanceof DataView);
  }
  var Ad = class {
    constructor(t2, e2, n2, i) {
      this.parameterPositions = t2, this._cachedIndex = 0, this.resultBuffer = void 0 !== i ? i : new e2.constructor(n2), this.sampleValues = e2, this.valueSize = n2, this.settings = null, this.DefaultSettings_ = {};
    }
    evaluate(t2) {
      const e2 = this.parameterPositions;
      let n2 = this._cachedIndex, i = e2[n2], r = e2[n2 - 1];
      t: {
        e: {
          let s;
          n: {
            i: if (!(t2 < i)) {
              for (let s2 = n2 + 2; ; ) {
                if (void 0 === i) {
                  if (t2 < r) break i;
                  return n2 = e2.length, this._cachedIndex = n2, this.copySampleValue_(n2 - 1);
                }
                if (n2 === s2) break;
                if (r = i, i = e2[++n2], t2 < i) break e;
              }
              s = e2.length;
              break n;
            }
            if (t2 >= r) break t;
            {
              const a = e2[1];
              t2 < a && (n2 = 2, r = a);
              for (let s2 = n2 - 2; ; ) {
                if (void 0 === r) return this._cachedIndex = 0, this.copySampleValue_(0);
                if (n2 === s2) break;
                if (i = r, r = e2[--n2 - 1], t2 >= r) break e;
              }
              s = n2, n2 = 0;
            }
          }
          for (; n2 < s; ) {
            const i2 = n2 + s >>> 1;
            t2 < e2[i2] ? s = i2 : n2 = i2 + 1;
          }
          if (i = e2[n2], r = e2[n2 - 1], void 0 === r) return this._cachedIndex = 0, this.copySampleValue_(0);
          if (void 0 === i) return n2 = e2.length, this._cachedIndex = n2, this.copySampleValue_(n2 - 1);
        }
        this._cachedIndex = n2, this.intervalChanged_(n2, r, i);
      }
      return this.interpolate_(n2, r, t2, i);
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(t2) {
      const e2 = this.resultBuffer, n2 = this.sampleValues, i = this.valueSize, r = t2 * i;
      for (let t3 = 0; t3 !== i; ++t3) e2[t3] = n2[r + t3];
      return e2;
    }
    interpolate_() {
      throw new Error("call to abstract method");
    }
    intervalChanged_() {
    }
  };
  var Rd = class extends Ad {
    constructor(t2, e2, n2, i) {
      super(t2, e2, n2, i), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = { endingStart: Ne, endingEnd: Ne };
    }
    intervalChanged_(t2, e2, n2) {
      const i = this.parameterPositions;
      let r = t2 - 2, s = t2 + 1, a = i[r], o = i[s];
      if (void 0 === a) switch (this.getSettings_().endingStart) {
        case Oe:
          r = t2, a = 2 * e2 - n2;
          break;
        case Fe:
          r = i.length - 2, a = e2 + i[r] - i[r + 1];
          break;
        default:
          r = t2, a = n2;
      }
      if (void 0 === o) switch (this.getSettings_().endingEnd) {
        case Oe:
          s = t2, o = 2 * n2 - e2;
          break;
        case Fe:
          s = 1, o = n2 + i[1] - i[0];
          break;
        default:
          s = t2 - 1, o = e2;
      }
      const l = 0.5 * (n2 - e2), c = this.valueSize;
      this._weightPrev = l / (e2 - a), this._weightNext = l / (o - n2), this._offsetPrev = r * c, this._offsetNext = s * c;
    }
    interpolate_(t2, e2, n2, i) {
      const r = this.resultBuffer, s = this.sampleValues, a = this.valueSize, o = t2 * a, l = o - a, c = this._offsetPrev, h = this._offsetNext, u2 = this._weightPrev, d2 = this._weightNext, p2 = (n2 - e2) / (i - e2), m = p2 * p2, f = m * p2, g2 = -u2 * f + 2 * u2 * m - u2 * p2, v = (1 + u2) * f + (-1.5 - 2 * u2) * m + (-0.5 + u2) * p2 + 1, _ = (-1 - d2) * f + (1.5 + d2) * m + 0.5 * p2, x = d2 * f - d2 * m;
      for (let t3 = 0; t3 !== a; ++t3) r[t3] = g2 * s[c + t3] + v * s[l + t3] + _ * s[o + t3] + x * s[h + t3];
      return r;
    }
  };
  var Cd = class extends Ad {
    constructor(t2, e2, n2, i) {
      super(t2, e2, n2, i);
    }
    interpolate_(t2, e2, n2, i) {
      const r = this.resultBuffer, s = this.sampleValues, a = this.valueSize, o = t2 * a, l = o - a, c = (n2 - e2) / (i - e2), h = 1 - c;
      for (let t3 = 0; t3 !== a; ++t3) r[t3] = s[l + t3] * h + s[o + t3] * c;
      return r;
    }
  };
  var Id = class extends Ad {
    constructor(t2, e2, n2, i) {
      super(t2, e2, n2, i);
    }
    interpolate_(t2) {
      return this.copySampleValue_(t2 - 1);
    }
  };
  var Pd = class {
    constructor(t2, e2, n2, i) {
      if (void 0 === t2) throw new Error("THREE.KeyframeTrack: track name is undefined");
      if (void 0 === e2 || 0 === e2.length) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t2);
      this.name = t2, this.times = Md(e2, this.TimeBufferType), this.values = Md(n2, this.ValueBufferType), this.setInterpolation(i || this.DefaultInterpolation);
    }
    static toJSON(t2) {
      const e2 = t2.constructor;
      let n2;
      if (e2.toJSON !== this.toJSON) n2 = e2.toJSON(t2);
      else {
        n2 = { name: t2.name, times: Md(t2.times, Array), values: Md(t2.values, Array) };
        const e3 = t2.getInterpolation();
        e3 !== t2.DefaultInterpolation && (n2.interpolation = e3);
      }
      return n2.type = t2.ValueTypeName, n2;
    }
    InterpolantFactoryMethodDiscrete(t2) {
      return new Id(this.times, this.values, this.getValueSize(), t2);
    }
    InterpolantFactoryMethodLinear(t2) {
      return new Cd(this.times, this.values, this.getValueSize(), t2);
    }
    InterpolantFactoryMethodSmooth(t2) {
      return new Rd(this.times, this.values, this.getValueSize(), t2);
    }
    setInterpolation(t2) {
      let e2;
      switch (t2) {
        case Le:
          e2 = this.InterpolantFactoryMethodDiscrete;
          break;
        case Ue:
          e2 = this.InterpolantFactoryMethodLinear;
          break;
        case De:
          e2 = this.InterpolantFactoryMethodSmooth;
      }
      if (void 0 === e2) {
        const e3 = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
        if (void 0 === this.createInterpolant) {
          if (t2 === this.DefaultInterpolation) throw new Error(e3);
          this.setInterpolation(this.DefaultInterpolation);
        }
        return console.warn("THREE.KeyframeTrack:", e3), this;
      }
      return this.createInterpolant = e2, this;
    }
    getInterpolation() {
      switch (this.createInterpolant) {
        case this.InterpolantFactoryMethodDiscrete:
          return Le;
        case this.InterpolantFactoryMethodLinear:
          return Ue;
        case this.InterpolantFactoryMethodSmooth:
          return De;
      }
    }
    getValueSize() {
      return this.values.length / this.times.length;
    }
    shift(t2) {
      if (0 !== t2) {
        const e2 = this.times;
        for (let n2 = 0, i = e2.length; n2 !== i; ++n2) e2[n2] += t2;
      }
      return this;
    }
    scale(t2) {
      if (1 !== t2) {
        const e2 = this.times;
        for (let n2 = 0, i = e2.length; n2 !== i; ++n2) e2[n2] *= t2;
      }
      return this;
    }
    trim(t2, e2) {
      const n2 = this.times, i = n2.length;
      let r = 0, s = i - 1;
      for (; r !== i && n2[r] < t2; ) ++r;
      for (; -1 !== s && n2[s] > e2; ) --s;
      if (++s, 0 !== r || s !== i) {
        r >= s && (s = Math.max(s, 1), r = s - 1);
        const t3 = this.getValueSize();
        this.times = n2.slice(r, s), this.values = this.values.slice(r * t3, s * t3);
      }
      return this;
    }
    validate() {
      let t2 = true;
      const e2 = this.getValueSize();
      e2 - Math.floor(e2) != 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), t2 = false);
      const n2 = this.times, i = this.values, r = n2.length;
      0 === r && (console.error("THREE.KeyframeTrack: Track is empty.", this), t2 = false);
      let s = null;
      for (let e3 = 0; e3 !== r; e3++) {
        const i2 = n2[e3];
        if ("number" == typeof i2 && isNaN(i2)) {
          console.error("THREE.KeyframeTrack: Time is not a valid number.", this, e3, i2), t2 = false;
          break;
        }
        if (null !== s && s > i2) {
          console.error("THREE.KeyframeTrack: Out of order keys.", this, e3, i2, s), t2 = false;
          break;
        }
        s = i2;
      }
      if (void 0 !== i && Sd(i)) for (let e3 = 0, n3 = i.length; e3 !== n3; ++e3) {
        const n4 = i[e3];
        if (isNaN(n4)) {
          console.error("THREE.KeyframeTrack: Value is not a valid number.", this, e3, n4), t2 = false;
          break;
        }
      }
      return t2;
    }
    optimize() {
      const t2 = this.times.slice(), e2 = this.values.slice(), n2 = this.getValueSize(), i = this.getInterpolation() === De, r = t2.length - 1;
      let s = 1;
      for (let a = 1; a < r; ++a) {
        let r2 = false;
        const o = t2[a];
        if (o !== t2[a + 1] && (1 !== a || o !== t2[0])) if (i) r2 = true;
        else {
          const t3 = a * n2, i2 = t3 - n2, s2 = t3 + n2;
          for (let a2 = 0; a2 !== n2; ++a2) {
            const n3 = e2[t3 + a2];
            if (n3 !== e2[i2 + a2] || n3 !== e2[s2 + a2]) {
              r2 = true;
              break;
            }
          }
        }
        if (r2) {
          if (a !== s) {
            t2[s] = t2[a];
            const i2 = a * n2, r3 = s * n2;
            for (let t3 = 0; t3 !== n2; ++t3) e2[r3 + t3] = e2[i2 + t3];
          }
          ++s;
        }
      }
      if (r > 0) {
        t2[s] = t2[r];
        for (let t3 = r * n2, i2 = s * n2, a = 0; a !== n2; ++a) e2[i2 + a] = e2[t3 + a];
        ++s;
      }
      return s !== t2.length ? (this.times = t2.slice(0, s), this.values = e2.slice(0, s * n2)) : (this.times = t2, this.values = e2), this;
    }
    clone() {
      const t2 = this.times.slice(), e2 = this.values.slice(), n2 = new (0, this.constructor)(this.name, t2, e2);
      return n2.createInterpolant = this.createInterpolant, n2;
    }
  };
  Pd.prototype.TimeBufferType = Float32Array, Pd.prototype.ValueBufferType = Float32Array, Pd.prototype.DefaultInterpolation = Ue;
  var Ld = class extends Pd {
    constructor(t2, e2, n2) {
      super(t2, e2, n2);
    }
  };
  Ld.prototype.ValueTypeName = "bool", Ld.prototype.ValueBufferType = Array, Ld.prototype.DefaultInterpolation = Le, Ld.prototype.InterpolantFactoryMethodLinear = void 0, Ld.prototype.InterpolantFactoryMethodSmooth = void 0;
  var Ud = class extends Pd {
  };
  Ud.prototype.ValueTypeName = "color";
  var Dd = class extends Pd {
  };
  Dd.prototype.ValueTypeName = "number";
  var Nd = class extends Ad {
    constructor(t2, e2, n2, i) {
      super(t2, e2, n2, i);
    }
    interpolate_(t2, e2, n2, i) {
      const r = this.resultBuffer, s = this.sampleValues, a = this.valueSize, o = (n2 - e2) / (i - e2);
      let l = t2 * a;
      for (let t3 = l + a; l !== t3; l += 4) Ri.slerpFlat(r, 0, s, l - a, s, l, o);
      return r;
    }
  };
  var Od = class extends Pd {
    InterpolantFactoryMethodLinear(t2) {
      return new Nd(this.times, this.values, this.getValueSize(), t2);
    }
  };
  Od.prototype.ValueTypeName = "quaternion", Od.prototype.InterpolantFactoryMethodSmooth = void 0;
  var Fd = class extends Pd {
    constructor(t2, e2, n2) {
      super(t2, e2, n2);
    }
  };
  Fd.prototype.ValueTypeName = "string", Fd.prototype.ValueBufferType = Array, Fd.prototype.DefaultInterpolation = Le, Fd.prototype.InterpolantFactoryMethodLinear = void 0, Fd.prototype.InterpolantFactoryMethodSmooth = void 0;
  var Bd = class extends Pd {
  };
  Bd.prototype.ValueTypeName = "vector";
  var Hd = class {
    constructor(t2, e2, n2) {
      const i = this;
      let r, s = false, a = 0, o = 0;
      const l = [];
      this.onStart = void 0, this.onLoad = t2, this.onProgress = e2, this.onError = n2, this.itemStart = function(t3) {
        o++, false === s && void 0 !== i.onStart && i.onStart(t3, a, o), s = true;
      }, this.itemEnd = function(t3) {
        a++, void 0 !== i.onProgress && i.onProgress(t3, a, o), a === o && (s = false, void 0 !== i.onLoad && i.onLoad());
      }, this.itemError = function(t3) {
        void 0 !== i.onError && i.onError(t3);
      }, this.resolveURL = function(t3) {
        return r ? r(t3) : t3;
      }, this.setURLModifier = function(t3) {
        return r = t3, this;
      }, this.addHandler = function(t3, e3) {
        return l.push(t3, e3), this;
      }, this.removeHandler = function(t3) {
        const e3 = l.indexOf(t3);
        return -1 !== e3 && l.splice(e3, 2), this;
      }, this.getHandler = function(t3) {
        for (let e3 = 0, n3 = l.length; e3 < n3; e3 += 2) {
          const n4 = l[e3], i2 = l[e3 + 1];
          if (n4.global && (n4.lastIndex = 0), n4.test(t3)) return i2;
        }
        return null;
      };
    }
  };
  var Gd = new Hd();
  var Wd = class {
    constructor(t2) {
      this.manager = void 0 !== t2 ? t2 : Gd, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {};
    }
    load() {
    }
    loadAsync(t2, e2) {
      const n2 = this;
      return new Promise((function(i, r) {
        n2.load(t2, i, e2, r);
      }));
    }
    parse() {
    }
    setCrossOrigin(t2) {
      return this.crossOrigin = t2, this;
    }
    setWithCredentials(t2) {
      return this.withCredentials = t2, this;
    }
    setPath(t2) {
      return this.path = t2, this;
    }
    setResourcePath(t2) {
      return this.resourcePath = t2, this;
    }
    setRequestHeader(t2) {
      return this.requestHeader = t2, this;
    }
  };
  Wd.DEFAULT_MATERIAL_NAME = "__DEFAULT";
  var tp = class extends Lr {
    constructor(t2, e2 = 1) {
      super(), this.isLight = true, this.type = "Light", this.color = new Kr(t2), this.intensity = e2;
    }
    dispose() {
    }
    copy(t2, e2) {
      return super.copy(t2, e2), this.color.copy(t2.color), this.intensity = t2.intensity, this;
    }
    toJSON(t2) {
      const e2 = super.toJSON(t2);
      return e2.object.color = this.color.getHex(), e2.object.intensity = this.intensity, void 0 !== this.groundColor && (e2.object.groundColor = this.groundColor.getHex()), void 0 !== this.distance && (e2.object.distance = this.distance), void 0 !== this.angle && (e2.object.angle = this.angle), void 0 !== this.decay && (e2.object.decay = this.decay), void 0 !== this.penumbra && (e2.object.penumbra = this.penumbra), void 0 !== this.shadow && (e2.object.shadow = this.shadow.toJSON()), void 0 !== this.target && (e2.object.target = this.target.uuid), e2;
    }
  };
  var ep = class extends tp {
    constructor(t2, e2, n2) {
      super(t2, n2), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(Lr.DEFAULT_UP), this.updateMatrix(), this.groundColor = new Kr(e2);
    }
    copy(t2, e2) {
      return super.copy(t2, e2), this.groundColor.copy(t2.groundColor), this;
    }
  };
  var np = new sr();
  var ip = new Ci();
  var rp = new Ci();
  var sp = class {
    constructor(t2) {
      this.camera = t2, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Jn(512, 512), this.map = null, this.mapPass = null, this.matrix = new sr(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new oa(), this._frameExtents = new Jn(1, 1), this._viewportCount = 1, this._viewports = [new Mi(0, 0, 1, 1)];
    }
    getViewportCount() {
      return this._viewportCount;
    }
    getFrustum() {
      return this._frustum;
    }
    updateMatrices(t2) {
      const e2 = this.camera, n2 = this.matrix;
      ip.setFromMatrixPosition(t2.matrixWorld), e2.position.copy(ip), rp.setFromMatrixPosition(t2.target.matrixWorld), e2.lookAt(rp), e2.updateMatrixWorld(), np.multiplyMatrices(e2.projectionMatrix, e2.matrixWorldInverse), this._frustum.setFromProjectionMatrix(np), n2.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), n2.multiply(np);
    }
    getViewport(t2) {
      return this._viewports[t2];
    }
    getFrameExtents() {
      return this._frameExtents;
    }
    dispose() {
      this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
    }
    copy(t2) {
      return this.camera = t2.camera.clone(), this.intensity = t2.intensity, this.bias = t2.bias, this.radius = t2.radius, this.mapSize.copy(t2.mapSize), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      const t2 = {};
      return 1 !== this.intensity && (t2.intensity = this.intensity), 0 !== this.bias && (t2.bias = this.bias), 0 !== this.normalBias && (t2.normalBias = this.normalBias), 1 !== this.radius && (t2.radius = this.radius), 512 === this.mapSize.x && 512 === this.mapSize.y || (t2.mapSize = this.mapSize.toArray()), t2.camera = this.camera.toJSON(false).object, delete t2.camera.matrix, t2;
    }
  };
  var lp = new sr();
  var cp = new Ci();
  var hp = new Ci();
  var up = class extends sp {
    constructor() {
      super(new Js(90, 1, 0.5, 500)), this.isPointLightShadow = true, this._frameExtents = new Jn(4, 2), this._viewportCount = 6, this._viewports = [new Mi(2, 1, 1, 1), new Mi(0, 1, 1, 1), new Mi(3, 1, 1, 1), new Mi(1, 1, 1, 1), new Mi(3, 0, 1, 1), new Mi(1, 0, 1, 1)], this._cubeDirections = [new Ci(1, 0, 0), new Ci(-1, 0, 0), new Ci(0, 0, 1), new Ci(0, 0, -1), new Ci(0, 1, 0), new Ci(0, -1, 0)], this._cubeUps = [new Ci(0, 1, 0), new Ci(0, 1, 0), new Ci(0, 1, 0), new Ci(0, 1, 0), new Ci(0, 0, 1), new Ci(0, 0, -1)];
    }
    updateMatrices(t2, e2 = 0) {
      const n2 = this.camera, i = this.matrix, r = t2.distance || n2.far;
      r !== n2.far && (n2.far = r, n2.updateProjectionMatrix()), cp.setFromMatrixPosition(t2.matrixWorld), n2.position.copy(cp), hp.copy(n2.position), hp.add(this._cubeDirections[e2]), n2.up.copy(this._cubeUps[e2]), n2.lookAt(hp), n2.updateMatrixWorld(), i.makeTranslation(-cp.x, -cp.y, -cp.z), lp.multiplyMatrices(n2.projectionMatrix, n2.matrixWorldInverse), this._frustum.setFromProjectionMatrix(lp);
    }
  };
  var dp = class extends tp {
    constructor(t2, e2, n2 = 0, i = 2) {
      super(t2, e2), this.isPointLight = true, this.type = "PointLight", this.distance = n2, this.decay = i, this.shadow = new up();
    }
    get power() {
      return 4 * this.intensity * Math.PI;
    }
    set power(t2) {
      this.intensity = t2 / (4 * Math.PI);
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(t2, e2) {
      return super.copy(t2, e2), this.distance = t2.distance, this.decay = t2.decay, this.shadow = t2.shadow.clone(), this;
    }
  };
  var pp = class extends sp {
    constructor() {
      super(new ba(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
    }
  };
  var mp = class extends tp {
    constructor(t2, e2) {
      super(t2, e2), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(Lr.DEFAULT_UP), this.updateMatrix(), this.target = new Lr(), this.shadow = new pp();
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(t2) {
      return super.copy(t2), this.target = t2.target.clone(), this.shadow = t2.shadow.clone(), this;
    }
  };
  var Pp = new sr();
  var Lp = new sr();
  var Up = new sr();
  var Np = class {
    constructor(t2 = true) {
      this.autoStart = t2, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = false;
    }
    start() {
      this.startTime = Op(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = true;
    }
    stop() {
      this.getElapsedTime(), this.running = false, this.autoStart = false;
    }
    getElapsedTime() {
      return this.getDelta(), this.elapsedTime;
    }
    getDelta() {
      let t2 = 0;
      if (this.autoStart && !this.running) return this.start(), 0;
      if (this.running) {
        const e2 = Op();
        t2 = (e2 - this.oldTime) / 1e3, this.oldTime = e2, this.elapsedTime += t2;
      }
      return t2;
    }
  };
  function Op() {
    return performance.now();
  }
  var Fp = new Ci();
  var Bp = new Ri();
  var zp = new Ci();
  var kp = new Ci();
  var Gp = new Ci();
  var Wp = new Ri();
  var Xp = new Ci();
  var jp = new Ci();
  var Jp = "\\[\\]\\.:\\/";
  var Kp = new RegExp("[" + Jp + "]", "g");
  var $p = "[^" + Jp + "]";
  var Qp = "[^" + Jp.replace("\\.", "") + "]";
  var tm = new RegExp("^" + /((?:WC+[\/:])*)/.source.replace("WC", $p) + /(WCOD+)?/.source.replace("WCOD", Qp) + /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", $p) + /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", $p) + "$");
  var em = ["material", "materials", "bones", "map"];
  var nm = class _nm {
    constructor(t2, e2, n2) {
      this.path = e2, this.parsedPath = n2 || _nm.parseTrackName(e2), this.node = _nm.findNode(t2, this.parsedPath.nodeName), this.rootNode = t2, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
    static create(t2, e2, n2) {
      return t2 && t2.isAnimationObjectGroup ? new _nm.Composite(t2, e2, n2) : new _nm(t2, e2, n2);
    }
    static sanitizeNodeName(t2) {
      return t2.replace(/\s/g, "_").replace(Kp, "");
    }
    static parseTrackName(t2) {
      const e2 = tm.exec(t2);
      if (null === e2) throw new Error("PropertyBinding: Cannot parse trackName: " + t2);
      const n2 = { nodeName: e2[2], objectName: e2[3], objectIndex: e2[4], propertyName: e2[5], propertyIndex: e2[6] }, i = n2.nodeName && n2.nodeName.lastIndexOf(".");
      if (void 0 !== i && -1 !== i) {
        const t3 = n2.nodeName.substring(i + 1);
        -1 !== em.indexOf(t3) && (n2.nodeName = n2.nodeName.substring(0, i), n2.objectName = t3);
      }
      if (null === n2.propertyName || 0 === n2.propertyName.length) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t2);
      return n2;
    }
    static findNode(t2, e2) {
      if (void 0 === e2 || "" === e2 || "." === e2 || -1 === e2 || e2 === t2.name || e2 === t2.uuid) return t2;
      if (t2.skeleton) {
        const n2 = t2.skeleton.getBoneByName(e2);
        if (void 0 !== n2) return n2;
      }
      if (t2.children) {
        const n2 = function(t3) {
          for (let i2 = 0; i2 < t3.length; i2++) {
            const r = t3[i2];
            if (r.name === e2 || r.uuid === e2) return r;
            const s = n2(r.children);
            if (s) return s;
          }
          return null;
        }, i = n2(t2.children);
        if (i) return i;
      }
      return null;
    }
    _getValue_unavailable() {
    }
    _setValue_unavailable() {
    }
    _getValue_direct(t2, e2) {
      t2[e2] = this.targetObject[this.propertyName];
    }
    _getValue_array(t2, e2) {
      const n2 = this.resolvedProperty;
      for (let i = 0, r = n2.length; i !== r; ++i) t2[e2++] = n2[i];
    }
    _getValue_arrayElement(t2, e2) {
      t2[e2] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(t2, e2) {
      this.resolvedProperty.toArray(t2, e2);
    }
    _setValue_direct(t2, e2) {
      this.targetObject[this.propertyName] = t2[e2];
    }
    _setValue_direct_setNeedsUpdate(t2, e2) {
      this.targetObject[this.propertyName] = t2[e2], this.targetObject.needsUpdate = true;
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(t2, e2) {
      this.targetObject[this.propertyName] = t2[e2], this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_array(t2, e2) {
      const n2 = this.resolvedProperty;
      for (let i = 0, r = n2.length; i !== r; ++i) n2[i] = t2[e2++];
    }
    _setValue_array_setNeedsUpdate(t2, e2) {
      const n2 = this.resolvedProperty;
      for (let i = 0, r = n2.length; i !== r; ++i) n2[i] = t2[e2++];
      this.targetObject.needsUpdate = true;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(t2, e2) {
      const n2 = this.resolvedProperty;
      for (let i = 0, r = n2.length; i !== r; ++i) n2[i] = t2[e2++];
      this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_arrayElement(t2, e2) {
      this.resolvedProperty[this.propertyIndex] = t2[e2];
    }
    _setValue_arrayElement_setNeedsUpdate(t2, e2) {
      this.resolvedProperty[this.propertyIndex] = t2[e2], this.targetObject.needsUpdate = true;
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(t2, e2) {
      this.resolvedProperty[this.propertyIndex] = t2[e2], this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_fromArray(t2, e2) {
      this.resolvedProperty.fromArray(t2, e2);
    }
    _setValue_fromArray_setNeedsUpdate(t2, e2) {
      this.resolvedProperty.fromArray(t2, e2), this.targetObject.needsUpdate = true;
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(t2, e2) {
      this.resolvedProperty.fromArray(t2, e2), this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _getValue_unbound(t2, e2) {
      this.bind(), this.getValue(t2, e2);
    }
    _setValue_unbound(t2, e2) {
      this.bind(), this.setValue(t2, e2);
    }
    bind() {
      let t2 = this.node;
      const e2 = this.parsedPath, n2 = e2.objectName, i = e2.propertyName;
      let r = e2.propertyIndex;
      if (t2 || (t2 = _nm.findNode(this.rootNode, e2.nodeName), this.node = t2), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t2) return void console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
      if (n2) {
        let i2 = e2.objectIndex;
        switch (n2) {
          case "materials":
            if (!t2.material) return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            if (!t2.material.materials) return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
            t2 = t2.material.materials;
            break;
          case "bones":
            if (!t2.skeleton) return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            t2 = t2.skeleton.bones;
            for (let e3 = 0; e3 < t2.length; e3++) if (t2[e3].name === i2) {
              i2 = e3;
              break;
            }
            break;
          case "map":
            if ("map" in t2) {
              t2 = t2.map;
              break;
            }
            if (!t2.material) return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            if (!t2.material.map) return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
            t2 = t2.material.map;
            break;
          default:
            if (void 0 === t2[n2]) return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
            t2 = t2[n2];
        }
        if (void 0 !== i2) {
          if (void 0 === t2[i2]) return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t2);
          t2 = t2[i2];
        }
      }
      const s = t2[i];
      if (void 0 === s) {
        const n3 = e2.nodeName;
        return void console.error("THREE.PropertyBinding: Trying to update property for track: " + n3 + "." + i + " but it wasn't found.", t2);
      }
      let a = this.Versioning.None;
      this.targetObject = t2, void 0 !== t2.needsUpdate ? a = this.Versioning.NeedsUpdate : void 0 !== t2.matrixWorldNeedsUpdate && (a = this.Versioning.MatrixWorldNeedsUpdate);
      let o = this.BindingType.Direct;
      if (void 0 !== r) {
        if ("morphTargetInfluences" === i) {
          if (!t2.geometry) return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
          if (!t2.geometry.morphAttributes) return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
          void 0 !== t2.morphTargetDictionary[r] && (r = t2.morphTargetDictionary[r]);
        }
        o = this.BindingType.ArrayElement, this.resolvedProperty = s, this.propertyIndex = r;
      } else void 0 !== s.fromArray && void 0 !== s.toArray ? (o = this.BindingType.HasFromToArray, this.resolvedProperty = s) : Array.isArray(s) ? (o = this.BindingType.EntireArray, this.resolvedProperty = s) : this.propertyName = i;
      this.getValue = this.GetterByBindingType[o], this.setValue = this.SetterByBindingTypeAndVersioning[o][a];
    }
    unbind() {
      this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
  };
  nm.Composite = class {
    constructor(t2, e2, n2) {
      const i = n2 || nm.parseTrackName(e2);
      this._targetGroup = t2, this._bindings = t2.subscribe_(e2, i);
    }
    getValue(t2, e2) {
      this.bind();
      const n2 = this._targetGroup.nCachedObjects_, i = this._bindings[n2];
      void 0 !== i && i.getValue(t2, e2);
    }
    setValue(t2, e2) {
      const n2 = this._bindings;
      for (let i = this._targetGroup.nCachedObjects_, r = n2.length; i !== r; ++i) n2[i].setValue(t2, e2);
    }
    bind() {
      const t2 = this._bindings;
      for (let e2 = this._targetGroup.nCachedObjects_, n2 = t2.length; e2 !== n2; ++e2) t2[e2].bind();
    }
    unbind() {
      const t2 = this._bindings;
      for (let e2 = this._targetGroup.nCachedObjects_, n2 = t2.length; e2 !== n2; ++e2) t2[e2].unbind();
    }
  }, nm.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 }, nm.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 }, nm.prototype.GetterByBindingType = [nm.prototype._getValue_direct, nm.prototype._getValue_array, nm.prototype._getValue_arrayElement, nm.prototype._getValue_toArray], nm.prototype.SetterByBindingTypeAndVersioning = [[nm.prototype._setValue_direct, nm.prototype._setValue_direct_setNeedsUpdate, nm.prototype._setValue_direct_setMatrixWorldNeedsUpdate], [nm.prototype._setValue_array, nm.prototype._setValue_array_setNeedsUpdate, nm.prototype._setValue_array_setMatrixWorldNeedsUpdate], [nm.prototype._setValue_arrayElement, nm.prototype._setValue_arrayElement_setNeedsUpdate, nm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [nm.prototype._setValue_fromArray, nm.prototype._setValue_fromArray_setNeedsUpdate, nm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
  var sm = new Float32Array(1);
  var dm = new sr();
  var pm = class {
    constructor(t2, e2, n2 = 0, i = 1 / 0) {
      this.ray = new rr(t2, e2), this.near = n2, this.far = i, this.camera = null, this.layers = new gr(), this.params = { Mesh: {}, Line: { threshold: 1 }, LOD: {}, Points: { threshold: 1 }, Sprite: {} };
    }
    set(t2, e2) {
      this.ray.set(t2, e2);
    }
    setFromCamera(t2, e2) {
      e2.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(e2.matrixWorld), this.ray.direction.set(t2.x, t2.y, 0.5).unproject(e2).sub(this.ray.origin).normalize(), this.camera = e2) : e2.isOrthographicCamera ? (this.ray.origin.set(t2.x, t2.y, (e2.near + e2.far) / (e2.near - e2.far)).unproject(e2), this.ray.direction.set(0, 0, -1).transformDirection(e2.matrixWorld), this.camera = e2) : console.error("THREE.Raycaster: Unsupported camera type: " + e2.type);
    }
    setFromXRController(t2) {
      return dm.identity().extractRotation(t2.matrixWorld), this.ray.origin.setFromMatrixPosition(t2.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(dm), this;
    }
    intersectObject(t2, e2 = true, n2 = []) {
      return fm(t2, this, n2, e2), n2.sort(mm), n2;
    }
    intersectObjects(t2, e2 = true, n2 = []) {
      for (let i = 0, r = t2.length; i < r; i++) fm(t2[i], this, n2, e2);
      return n2.sort(mm), n2;
    }
  };
  function mm(t2, e2) {
    return t2.distance - e2.distance;
  }
  function fm(t2, e2, n2, i) {
    let r = true;
    if (t2.layers.test(e2.layers)) {
      false === t2.raycast(e2, n2) && (r = false);
    }
    if (true === r && true === i) {
      const i2 = t2.children;
      for (let t3 = 0, r2 = i2.length; t3 < r2; t3++) fm(i2[t3], e2, n2, true);
    }
  }
  var gm = class {
    constructor(t2 = 1, e2 = 0, n2 = 0) {
      return this.radius = t2, this.phi = e2, this.theta = n2, this;
    }
    set(t2, e2, n2) {
      return this.radius = t2, this.phi = e2, this.theta = n2, this;
    }
    copy(t2) {
      return this.radius = t2.radius, this.phi = t2.phi, this.theta = t2.theta, this;
    }
    makeSafe() {
      const t2 = 1e-6;
      return this.phi = Math.max(t2, Math.min(Math.PI - t2, this.phi)), this;
    }
    setFromVector3(t2) {
      return this.setFromCartesianCoords(t2.x, t2.y, t2.z);
    }
    setFromCartesianCoords(t2, e2, n2) {
      return this.radius = Math.sqrt(t2 * t2 + e2 * e2 + n2 * n2), 0 === this.radius ? (this.theta = 0, this.phi = 0) : (this.theta = Math.atan2(t2, n2), this.phi = Math.acos(Wn(e2 / this.radius, -1, 1))), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  var xm = new Jn();
  var Mm = new Ci();
  var Sm = new Ci();
  var Tm = new Ci();
  var Em = new Ci();
  var Am = new sr();
  var Rm = new sr();
  var Lm = new Ci();
  var Um = new Kr();
  var Dm = new Kr();
  var Om = class extends Ah {
    constructor(t2 = 10, e2 = 10, n2 = 4473924, i = 8947848) {
      n2 = new Kr(n2), i = new Kr(i);
      const r = e2 / 2, s = t2 / e2, a = t2 / 2, o = [], l = [];
      for (let t3 = 0, c2 = 0, h = -a; t3 <= e2; t3++, h += s) {
        o.push(-a, 0, h, a, 0, h), o.push(h, 0, -a, h, 0, a);
        const e3 = t3 === r ? n2 : i;
        e3.toArray(l, c2), c2 += 3, e3.toArray(l, c2), c2 += 3, e3.toArray(l, c2), c2 += 3, e3.toArray(l, c2), c2 += 3;
      }
      const c = new Es();
      c.setAttribute("position", new _s(o, 3)), c.setAttribute("color", new _s(l, 3));
      super(c, new fh({ vertexColors: true, toneMapped: false })), this.type = "GridHelper";
    }
    dispose() {
      this.geometry.dispose(), this.material.dispose();
    }
  };
  var Bm = new Ci();
  var zm = new Ci();
  var km = new Ci();
  var Hm = new Ci();
  var Gm = new js();
  var jm = new Li();
  var Jm = new Ci();
  var nf = class extends Bn {
    constructor(t2, e2 = null) {
      super(), this.object = t2, this.domElement = e2, this.enabled = true, this.state = -1, this.keys = {}, this.mouseButtons = { LEFT: null, MIDDLE: null, RIGHT: null }, this.touches = { ONE: null, TWO: null };
    }
    connect() {
    }
    disconnect() {
    }
    dispose() {
    }
    update() {
    }
  };
  "undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: t } })), "undefined" != typeof window && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = t);

  // ../../../tmp/claude-0/-home-user/951d0b4a-c137-5334-b3a3-a200e0069766/scratchpad/zwilling/lib/addons/controls/OrbitControls.js
  var _changeEvent = { type: "change" };
  var _startEvent = { type: "start" };
  var _endEvent = { type: "end" };
  var _ray = new rr();
  var _plane = new ra();
  var _TILT_LIMIT = Math.cos(70 * Zn.DEG2RAD);
  var _v = new Ci();
  var _twoPI = 2 * Math.PI;
  var _STATE = {
    NONE: -1,
    ROTATE: 0,
    DOLLY: 1,
    PAN: 2,
    TOUCH_ROTATE: 3,
    TOUCH_PAN: 4,
    TOUCH_DOLLY_PAN: 5,
    TOUCH_DOLLY_ROTATE: 6
  };
  var _EPS = 1e-6;
  var OrbitControls = class extends nf {
    constructor(object, domElement = null) {
      super(object, domElement);
      this.state = _STATE.NONE;
      this.enabled = true;
      this.target = new Ci();
      this.cursor = new Ci();
      this.minDistance = 0;
      this.maxDistance = Infinity;
      this.minZoom = 0;
      this.maxZoom = Infinity;
      this.minTargetRadius = 0;
      this.maxTargetRadius = Infinity;
      this.minPolarAngle = 0;
      this.maxPolarAngle = Math.PI;
      this.minAzimuthAngle = -Infinity;
      this.maxAzimuthAngle = Infinity;
      this.enableDamping = false;
      this.dampingFactor = 0.05;
      this.enableZoom = true;
      this.zoomSpeed = 1;
      this.enableRotate = true;
      this.rotateSpeed = 1;
      this.enablePan = true;
      this.panSpeed = 1;
      this.screenSpacePanning = true;
      this.keyPanSpeed = 7;
      this.zoomToCursor = false;
      this.autoRotate = false;
      this.autoRotateSpeed = 2;
      this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" };
      this.mouseButtons = { LEFT: e.ROTATE, MIDDLE: e.DOLLY, RIGHT: e.PAN };
      this.touches = { ONE: n.ROTATE, TWO: n.DOLLY_PAN };
      this.target0 = this.target.clone();
      this.position0 = this.object.position.clone();
      this.zoom0 = this.object.zoom;
      this._domElementKeyEvents = null;
      this._lastPosition = new Ci();
      this._lastQuaternion = new Ri();
      this._lastTargetPosition = new Ci();
      this._quat = new Ri().setFromUnitVectors(object.up, new Ci(0, 1, 0));
      this._quatInverse = this._quat.clone().invert();
      this._spherical = new gm();
      this._sphericalDelta = new gm();
      this._scale = 1;
      this._panOffset = new Ci();
      this._rotateStart = new Jn();
      this._rotateEnd = new Jn();
      this._rotateDelta = new Jn();
      this._panStart = new Jn();
      this._panEnd = new Jn();
      this._panDelta = new Jn();
      this._dollyStart = new Jn();
      this._dollyEnd = new Jn();
      this._dollyDelta = new Jn();
      this._dollyDirection = new Ci();
      this._mouse = new Jn();
      this._performCursorZoom = false;
      this._pointers = [];
      this._pointerPositions = {};
      this._controlActive = false;
      this._onPointerMove = onPointerMove.bind(this);
      this._onPointerDown = onPointerDown.bind(this);
      this._onPointerUp = onPointerUp.bind(this);
      this._onContextMenu = onContextMenu.bind(this);
      this._onMouseWheel = onMouseWheel.bind(this);
      this._onKeyDown = onKeyDown.bind(this);
      this._onTouchStart = onTouchStart.bind(this);
      this._onTouchMove = onTouchMove.bind(this);
      this._onMouseDown = onMouseDown.bind(this);
      this._onMouseMove = onMouseMove.bind(this);
      this._interceptControlDown = interceptControlDown.bind(this);
      this._interceptControlUp = interceptControlUp.bind(this);
      if (this.domElement !== null) {
        this.connect();
      }
      this.update();
    }
    connect() {
      this.domElement.addEventListener("pointerdown", this._onPointerDown);
      this.domElement.addEventListener("pointercancel", this._onPointerUp);
      this.domElement.addEventListener("contextmenu", this._onContextMenu);
      this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: false });
      const document2 = this.domElement.getRootNode();
      document2.addEventListener("keydown", this._interceptControlDown, { passive: true, capture: true });
      this.domElement.style.touchAction = "none";
    }
    disconnect() {
      this.domElement.removeEventListener("pointerdown", this._onPointerDown);
      this.domElement.removeEventListener("pointermove", this._onPointerMove);
      this.domElement.removeEventListener("pointerup", this._onPointerUp);
      this.domElement.removeEventListener("pointercancel", this._onPointerUp);
      this.domElement.removeEventListener("wheel", this._onMouseWheel);
      this.domElement.removeEventListener("contextmenu", this._onContextMenu);
      this.stopListenToKeyEvents();
      const document2 = this.domElement.getRootNode();
      document2.removeEventListener("keydown", this._interceptControlDown, { capture: true });
      this.domElement.style.touchAction = "auto";
    }
    dispose() {
      this.disconnect();
    }
    getPolarAngle() {
      return this._spherical.phi;
    }
    getAzimuthalAngle() {
      return this._spherical.theta;
    }
    getDistance() {
      return this.object.position.distanceTo(this.target);
    }
    listenToKeyEvents(domElement) {
      domElement.addEventListener("keydown", this._onKeyDown);
      this._domElementKeyEvents = domElement;
    }
    stopListenToKeyEvents() {
      if (this._domElementKeyEvents !== null) {
        this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown);
        this._domElementKeyEvents = null;
      }
    }
    saveState() {
      this.target0.copy(this.target);
      this.position0.copy(this.object.position);
      this.zoom0 = this.object.zoom;
    }
    reset() {
      this.target.copy(this.target0);
      this.object.position.copy(this.position0);
      this.object.zoom = this.zoom0;
      this.object.updateProjectionMatrix();
      this.dispatchEvent(_changeEvent);
      this.update();
      this.state = _STATE.NONE;
    }
    update(deltaTime = null) {
      const position = this.object.position;
      _v.copy(position).sub(this.target);
      _v.applyQuaternion(this._quat);
      this._spherical.setFromVector3(_v);
      if (this.autoRotate && this.state === _STATE.NONE) {
        this._rotateLeft(this._getAutoRotationAngle(deltaTime));
      }
      if (this.enableDamping) {
        this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor;
        this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor;
      } else {
        this._spherical.theta += this._sphericalDelta.theta;
        this._spherical.phi += this._sphericalDelta.phi;
      }
      let min = this.minAzimuthAngle;
      let max = this.maxAzimuthAngle;
      if (isFinite(min) && isFinite(max)) {
        if (min < -Math.PI) min += _twoPI;
        else if (min > Math.PI) min -= _twoPI;
        if (max < -Math.PI) max += _twoPI;
        else if (max > Math.PI) max -= _twoPI;
        if (min <= max) {
          this._spherical.theta = Math.max(min, Math.min(max, this._spherical.theta));
        } else {
          this._spherical.theta = this._spherical.theta > (min + max) / 2 ? Math.max(min, this._spherical.theta) : Math.min(max, this._spherical.theta);
        }
      }
      this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi));
      this._spherical.makeSafe();
      if (this.enableDamping === true) {
        this.target.addScaledVector(this._panOffset, this.dampingFactor);
      } else {
        this.target.add(this._panOffset);
      }
      this.target.sub(this.cursor);
      this.target.clampLength(this.minTargetRadius, this.maxTargetRadius);
      this.target.add(this.cursor);
      let zoomChanged = false;
      if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera) {
        this._spherical.radius = this._clampDistance(this._spherical.radius);
      } else {
        const prevRadius = this._spherical.radius;
        this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale);
        zoomChanged = prevRadius != this._spherical.radius;
      }
      _v.setFromSpherical(this._spherical);
      _v.applyQuaternion(this._quatInverse);
      position.copy(this.target).add(_v);
      this.object.lookAt(this.target);
      if (this.enableDamping === true) {
        this._sphericalDelta.theta *= 1 - this.dampingFactor;
        this._sphericalDelta.phi *= 1 - this.dampingFactor;
        this._panOffset.multiplyScalar(1 - this.dampingFactor);
      } else {
        this._sphericalDelta.set(0, 0, 0);
        this._panOffset.set(0, 0, 0);
      }
      if (this.zoomToCursor && this._performCursorZoom) {
        let newRadius = null;
        if (this.object.isPerspectiveCamera) {
          const prevRadius = _v.length();
          newRadius = this._clampDistance(prevRadius * this._scale);
          const radiusDelta = prevRadius - newRadius;
          this.object.position.addScaledVector(this._dollyDirection, radiusDelta);
          this.object.updateMatrixWorld();
          zoomChanged = !!radiusDelta;
        } else if (this.object.isOrthographicCamera) {
          const mouseBefore = new Ci(this._mouse.x, this._mouse.y, 0);
          mouseBefore.unproject(this.object);
          const prevZoom = this.object.zoom;
          this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale));
          this.object.updateProjectionMatrix();
          zoomChanged = prevZoom !== this.object.zoom;
          const mouseAfter = new Ci(this._mouse.x, this._mouse.y, 0);
          mouseAfter.unproject(this.object);
          this.object.position.sub(mouseAfter).add(mouseBefore);
          this.object.updateMatrixWorld();
          newRadius = _v.length();
        } else {
          console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.");
          this.zoomToCursor = false;
        }
        if (newRadius !== null) {
          if (this.screenSpacePanning) {
            this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(newRadius).add(this.object.position);
          } else {
            _ray.origin.copy(this.object.position);
            _ray.direction.set(0, 0, -1).transformDirection(this.object.matrix);
            if (Math.abs(this.object.up.dot(_ray.direction)) < _TILT_LIMIT) {
              this.object.lookAt(this.target);
            } else {
              _plane.setFromNormalAndCoplanarPoint(this.object.up, this.target);
              _ray.intersectPlane(_plane, this.target);
            }
          }
        }
      } else if (this.object.isOrthographicCamera) {
        const prevZoom = this.object.zoom;
        this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale));
        if (prevZoom !== this.object.zoom) {
          this.object.updateProjectionMatrix();
          zoomChanged = true;
        }
      }
      this._scale = 1;
      this._performCursorZoom = false;
      if (zoomChanged || this._lastPosition.distanceToSquared(this.object.position) > _EPS || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > _EPS || this._lastTargetPosition.distanceToSquared(this.target) > _EPS) {
        this.dispatchEvent(_changeEvent);
        this._lastPosition.copy(this.object.position);
        this._lastQuaternion.copy(this.object.quaternion);
        this._lastTargetPosition.copy(this.target);
        return true;
      }
      return false;
    }
    _getAutoRotationAngle(deltaTime) {
      if (deltaTime !== null) {
        return _twoPI / 60 * this.autoRotateSpeed * deltaTime;
      } else {
        return _twoPI / 60 / 60 * this.autoRotateSpeed;
      }
    }
    _getZoomScale(delta) {
      const normalizedDelta = Math.abs(delta * 0.01);
      return Math.pow(0.95, this.zoomSpeed * normalizedDelta);
    }
    _rotateLeft(angle) {
      this._sphericalDelta.theta -= angle;
    }
    _rotateUp(angle) {
      this._sphericalDelta.phi -= angle;
    }
    _panLeft(distance, objectMatrix) {
      _v.setFromMatrixColumn(objectMatrix, 0);
      _v.multiplyScalar(-distance);
      this._panOffset.add(_v);
    }
    _panUp(distance, objectMatrix) {
      if (this.screenSpacePanning === true) {
        _v.setFromMatrixColumn(objectMatrix, 1);
      } else {
        _v.setFromMatrixColumn(objectMatrix, 0);
        _v.crossVectors(this.object.up, _v);
      }
      _v.multiplyScalar(distance);
      this._panOffset.add(_v);
    }
    // deltaX and deltaY are in pixels; right and down are positive
    _pan(deltaX, deltaY) {
      const element = this.domElement;
      if (this.object.isPerspectiveCamera) {
        const position = this.object.position;
        _v.copy(position).sub(this.target);
        let targetDistance = _v.length();
        targetDistance *= Math.tan(this.object.fov / 2 * Math.PI / 180);
        this._panLeft(2 * deltaX * targetDistance / element.clientHeight, this.object.matrix);
        this._panUp(2 * deltaY * targetDistance / element.clientHeight, this.object.matrix);
      } else if (this.object.isOrthographicCamera) {
        this._panLeft(deltaX * (this.object.right - this.object.left) / this.object.zoom / element.clientWidth, this.object.matrix);
        this._panUp(deltaY * (this.object.top - this.object.bottom) / this.object.zoom / element.clientHeight, this.object.matrix);
      } else {
        console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.");
        this.enablePan = false;
      }
    }
    _dollyOut(dollyScale) {
      if (this.object.isPerspectiveCamera || this.object.isOrthographicCamera) {
        this._scale /= dollyScale;
      } else {
        console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.");
        this.enableZoom = false;
      }
    }
    _dollyIn(dollyScale) {
      if (this.object.isPerspectiveCamera || this.object.isOrthographicCamera) {
        this._scale *= dollyScale;
      } else {
        console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.");
        this.enableZoom = false;
      }
    }
    _updateZoomParameters(x, y2) {
      if (!this.zoomToCursor) {
        return;
      }
      this._performCursorZoom = true;
      const rect = this.domElement.getBoundingClientRect();
      const dx = x - rect.left;
      const dy = y2 - rect.top;
      const w2 = rect.width;
      const h = rect.height;
      this._mouse.x = dx / w2 * 2 - 1;
      this._mouse.y = -(dy / h) * 2 + 1;
      this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
    }
    _clampDistance(dist) {
      return Math.max(this.minDistance, Math.min(this.maxDistance, dist));
    }
    //
    // event callbacks - update the object state
    //
    _handleMouseDownRotate(event) {
      this._rotateStart.set(event.clientX, event.clientY);
    }
    _handleMouseDownDolly(event) {
      this._updateZoomParameters(event.clientX, event.clientX);
      this._dollyStart.set(event.clientX, event.clientY);
    }
    _handleMouseDownPan(event) {
      this._panStart.set(event.clientX, event.clientY);
    }
    _handleMouseMoveRotate(event) {
      this._rotateEnd.set(event.clientX, event.clientY);
      this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
      const element = this.domElement;
      this._rotateLeft(_twoPI * this._rotateDelta.x / element.clientHeight);
      this._rotateUp(_twoPI * this._rotateDelta.y / element.clientHeight);
      this._rotateStart.copy(this._rotateEnd);
      this.update();
    }
    _handleMouseMoveDolly(event) {
      this._dollyEnd.set(event.clientX, event.clientY);
      this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart);
      if (this._dollyDelta.y > 0) {
        this._dollyOut(this._getZoomScale(this._dollyDelta.y));
      } else if (this._dollyDelta.y < 0) {
        this._dollyIn(this._getZoomScale(this._dollyDelta.y));
      }
      this._dollyStart.copy(this._dollyEnd);
      this.update();
    }
    _handleMouseMovePan(event) {
      this._panEnd.set(event.clientX, event.clientY);
      this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed);
      this._pan(this._panDelta.x, this._panDelta.y);
      this._panStart.copy(this._panEnd);
      this.update();
    }
    _handleMouseWheel(event) {
      this._updateZoomParameters(event.clientX, event.clientY);
      if (event.deltaY < 0) {
        this._dollyIn(this._getZoomScale(event.deltaY));
      } else if (event.deltaY > 0) {
        this._dollyOut(this._getZoomScale(event.deltaY));
      }
      this.update();
    }
    _handleKeyDown(event) {
      let needsUpdate = false;
      switch (event.code) {
        case this.keys.UP:
          if (event.ctrlKey || event.metaKey || event.shiftKey) {
            this._rotateUp(_twoPI * this.rotateSpeed / this.domElement.clientHeight);
          } else {
            this._pan(0, this.keyPanSpeed);
          }
          needsUpdate = true;
          break;
        case this.keys.BOTTOM:
          if (event.ctrlKey || event.metaKey || event.shiftKey) {
            this._rotateUp(-_twoPI * this.rotateSpeed / this.domElement.clientHeight);
          } else {
            this._pan(0, -this.keyPanSpeed);
          }
          needsUpdate = true;
          break;
        case this.keys.LEFT:
          if (event.ctrlKey || event.metaKey || event.shiftKey) {
            this._rotateLeft(_twoPI * this.rotateSpeed / this.domElement.clientHeight);
          } else {
            this._pan(this.keyPanSpeed, 0);
          }
          needsUpdate = true;
          break;
        case this.keys.RIGHT:
          if (event.ctrlKey || event.metaKey || event.shiftKey) {
            this._rotateLeft(-_twoPI * this.rotateSpeed / this.domElement.clientHeight);
          } else {
            this._pan(-this.keyPanSpeed, 0);
          }
          needsUpdate = true;
          break;
      }
      if (needsUpdate) {
        event.preventDefault();
        this.update();
      }
    }
    _handleTouchStartRotate(event) {
      if (this._pointers.length === 1) {
        this._rotateStart.set(event.pageX, event.pageY);
      } else {
        const position = this._getSecondPointerPosition(event);
        const x = 0.5 * (event.pageX + position.x);
        const y2 = 0.5 * (event.pageY + position.y);
        this._rotateStart.set(x, y2);
      }
    }
    _handleTouchStartPan(event) {
      if (this._pointers.length === 1) {
        this._panStart.set(event.pageX, event.pageY);
      } else {
        const position = this._getSecondPointerPosition(event);
        const x = 0.5 * (event.pageX + position.x);
        const y2 = 0.5 * (event.pageY + position.y);
        this._panStart.set(x, y2);
      }
    }
    _handleTouchStartDolly(event) {
      const position = this._getSecondPointerPosition(event);
      const dx = event.pageX - position.x;
      const dy = event.pageY - position.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      this._dollyStart.set(0, distance);
    }
    _handleTouchStartDollyPan(event) {
      if (this.enableZoom) this._handleTouchStartDolly(event);
      if (this.enablePan) this._handleTouchStartPan(event);
    }
    _handleTouchStartDollyRotate(event) {
      if (this.enableZoom) this._handleTouchStartDolly(event);
      if (this.enableRotate) this._handleTouchStartRotate(event);
    }
    _handleTouchMoveRotate(event) {
      if (this._pointers.length == 1) {
        this._rotateEnd.set(event.pageX, event.pageY);
      } else {
        const position = this._getSecondPointerPosition(event);
        const x = 0.5 * (event.pageX + position.x);
        const y2 = 0.5 * (event.pageY + position.y);
        this._rotateEnd.set(x, y2);
      }
      this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
      const element = this.domElement;
      this._rotateLeft(_twoPI * this._rotateDelta.x / element.clientHeight);
      this._rotateUp(_twoPI * this._rotateDelta.y / element.clientHeight);
      this._rotateStart.copy(this._rotateEnd);
    }
    _handleTouchMovePan(event) {
      if (this._pointers.length === 1) {
        this._panEnd.set(event.pageX, event.pageY);
      } else {
        const position = this._getSecondPointerPosition(event);
        const x = 0.5 * (event.pageX + position.x);
        const y2 = 0.5 * (event.pageY + position.y);
        this._panEnd.set(x, y2);
      }
      this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed);
      this._pan(this._panDelta.x, this._panDelta.y);
      this._panStart.copy(this._panEnd);
    }
    _handleTouchMoveDolly(event) {
      const position = this._getSecondPointerPosition(event);
      const dx = event.pageX - position.x;
      const dy = event.pageY - position.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      this._dollyEnd.set(0, distance);
      this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed));
      this._dollyOut(this._dollyDelta.y);
      this._dollyStart.copy(this._dollyEnd);
      const centerX = (event.pageX + position.x) * 0.5;
      const centerY = (event.pageY + position.y) * 0.5;
      this._updateZoomParameters(centerX, centerY);
    }
    _handleTouchMoveDollyPan(event) {
      if (this.enableZoom) this._handleTouchMoveDolly(event);
      if (this.enablePan) this._handleTouchMovePan(event);
    }
    _handleTouchMoveDollyRotate(event) {
      if (this.enableZoom) this._handleTouchMoveDolly(event);
      if (this.enableRotate) this._handleTouchMoveRotate(event);
    }
    // pointers
    _addPointer(event) {
      this._pointers.push(event.pointerId);
    }
    _removePointer(event) {
      delete this._pointerPositions[event.pointerId];
      for (let i = 0; i < this._pointers.length; i++) {
        if (this._pointers[i] == event.pointerId) {
          this._pointers.splice(i, 1);
          return;
        }
      }
    }
    _isTrackingPointer(event) {
      for (let i = 0; i < this._pointers.length; i++) {
        if (this._pointers[i] == event.pointerId) return true;
      }
      return false;
    }
    _trackPointer(event) {
      let position = this._pointerPositions[event.pointerId];
      if (position === void 0) {
        position = new Jn();
        this._pointerPositions[event.pointerId] = position;
      }
      position.set(event.pageX, event.pageY);
    }
    _getSecondPointerPosition(event) {
      const pointerId = event.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
      return this._pointerPositions[pointerId];
    }
    //
    _customWheelEvent(event) {
      const mode = event.deltaMode;
      const newEvent = {
        clientX: event.clientX,
        clientY: event.clientY,
        deltaY: event.deltaY
      };
      switch (mode) {
        case 1:
          newEvent.deltaY *= 16;
          break;
        case 2:
          newEvent.deltaY *= 100;
          break;
      }
      if (event.ctrlKey && !this._controlActive) {
        newEvent.deltaY *= 10;
      }
      return newEvent;
    }
  };
  function onPointerDown(event) {
    if (this.enabled === false) return;
    if (this._pointers.length === 0) {
      this.domElement.setPointerCapture(event.pointerId);
      this.domElement.addEventListener("pointermove", this._onPointerMove);
      this.domElement.addEventListener("pointerup", this._onPointerUp);
    }
    if (this._isTrackingPointer(event)) return;
    this._addPointer(event);
    if (event.pointerType === "touch") {
      this._onTouchStart(event);
    } else {
      this._onMouseDown(event);
    }
  }
  function onPointerMove(event) {
    if (this.enabled === false) return;
    if (event.pointerType === "touch") {
      this._onTouchMove(event);
    } else {
      this._onMouseMove(event);
    }
  }
  function onPointerUp(event) {
    this._removePointer(event);
    switch (this._pointers.length) {
      case 0:
        this.domElement.releasePointerCapture(event.pointerId);
        this.domElement.removeEventListener("pointermove", this._onPointerMove);
        this.domElement.removeEventListener("pointerup", this._onPointerUp);
        this.dispatchEvent(_endEvent);
        this.state = _STATE.NONE;
        break;
      case 1:
        const pointerId = this._pointers[0];
        const position = this._pointerPositions[pointerId];
        this._onTouchStart({ pointerId, pageX: position.x, pageY: position.y });
        break;
    }
  }
  function onMouseDown(event) {
    let mouseAction;
    switch (event.button) {
      case 0:
        mouseAction = this.mouseButtons.LEFT;
        break;
      case 1:
        mouseAction = this.mouseButtons.MIDDLE;
        break;
      case 2:
        mouseAction = this.mouseButtons.RIGHT;
        break;
      default:
        mouseAction = -1;
    }
    switch (mouseAction) {
      case e.DOLLY:
        if (this.enableZoom === false) return;
        this._handleMouseDownDolly(event);
        this.state = _STATE.DOLLY;
        break;
      case e.ROTATE:
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
          if (this.enablePan === false) return;
          this._handleMouseDownPan(event);
          this.state = _STATE.PAN;
        } else {
          if (this.enableRotate === false) return;
          this._handleMouseDownRotate(event);
          this.state = _STATE.ROTATE;
        }
        break;
      case e.PAN:
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
          if (this.enableRotate === false) return;
          this._handleMouseDownRotate(event);
          this.state = _STATE.ROTATE;
        } else {
          if (this.enablePan === false) return;
          this._handleMouseDownPan(event);
          this.state = _STATE.PAN;
        }
        break;
      default:
        this.state = _STATE.NONE;
    }
    if (this.state !== _STATE.NONE) {
      this.dispatchEvent(_startEvent);
    }
  }
  function onMouseMove(event) {
    switch (this.state) {
      case _STATE.ROTATE:
        if (this.enableRotate === false) return;
        this._handleMouseMoveRotate(event);
        break;
      case _STATE.DOLLY:
        if (this.enableZoom === false) return;
        this._handleMouseMoveDolly(event);
        break;
      case _STATE.PAN:
        if (this.enablePan === false) return;
        this._handleMouseMovePan(event);
        break;
    }
  }
  function onMouseWheel(event) {
    if (this.enabled === false || this.enableZoom === false || this.state !== _STATE.NONE) return;
    event.preventDefault();
    this.dispatchEvent(_startEvent);
    this._handleMouseWheel(this._customWheelEvent(event));
    this.dispatchEvent(_endEvent);
  }
  function onKeyDown(event) {
    if (this.enabled === false || this.enablePan === false) return;
    this._handleKeyDown(event);
  }
  function onTouchStart(event) {
    this._trackPointer(event);
    switch (this._pointers.length) {
      case 1:
        switch (this.touches.ONE) {
          case n.ROTATE:
            if (this.enableRotate === false) return;
            this._handleTouchStartRotate(event);
            this.state = _STATE.TOUCH_ROTATE;
            break;
          case n.PAN:
            if (this.enablePan === false) return;
            this._handleTouchStartPan(event);
            this.state = _STATE.TOUCH_PAN;
            break;
          default:
            this.state = _STATE.NONE;
        }
        break;
      case 2:
        switch (this.touches.TWO) {
          case n.DOLLY_PAN:
            if (this.enableZoom === false && this.enablePan === false) return;
            this._handleTouchStartDollyPan(event);
            this.state = _STATE.TOUCH_DOLLY_PAN;
            break;
          case n.DOLLY_ROTATE:
            if (this.enableZoom === false && this.enableRotate === false) return;
            this._handleTouchStartDollyRotate(event);
            this.state = _STATE.TOUCH_DOLLY_ROTATE;
            break;
          default:
            this.state = _STATE.NONE;
        }
        break;
      default:
        this.state = _STATE.NONE;
    }
    if (this.state !== _STATE.NONE) {
      this.dispatchEvent(_startEvent);
    }
  }
  function onTouchMove(event) {
    this._trackPointer(event);
    switch (this.state) {
      case _STATE.TOUCH_ROTATE:
        if (this.enableRotate === false) return;
        this._handleTouchMoveRotate(event);
        this.update();
        break;
      case _STATE.TOUCH_PAN:
        if (this.enablePan === false) return;
        this._handleTouchMovePan(event);
        this.update();
        break;
      case _STATE.TOUCH_DOLLY_PAN:
        if (this.enableZoom === false && this.enablePan === false) return;
        this._handleTouchMoveDollyPan(event);
        this.update();
        break;
      case _STATE.TOUCH_DOLLY_ROTATE:
        if (this.enableZoom === false && this.enableRotate === false) return;
        this._handleTouchMoveDollyRotate(event);
        this.update();
        break;
      default:
        this.state = _STATE.NONE;
    }
  }
  function onContextMenu(event) {
    if (this.enabled === false) return;
    event.preventDefault();
  }
  function interceptControlDown(event) {
    if (event.key === "Control") {
      this._controlActive = true;
      const document2 = this.domElement.getRootNode();
      document2.addEventListener("keyup", this._interceptControlUp, { passive: true, capture: true });
    }
  }
  function interceptControlUp(event) {
    if (event.key === "Control") {
      this._controlActive = false;
      const document2 = this.domElement.getRootNode();
      document2.removeEventListener("keyup", this._interceptControlUp, { passive: true, capture: true });
    }
  }

  // ../../../tmp/claude-0/-home-user/951d0b4a-c137-5334-b3a3-a200e0069766/scratchpad/zwilling/boards.js
  var BOARDS = [{ "id": "unoq", "name": "UNO Q", "titel": "Arduino UNO Q", "mcu": { "name": "STM32U585", "arch": "stm32", "takt": "160 MHz", "flash": "2 MB", "ram": "786 KB", "eeprom": "–", "spannung": "3,3 V (5-V-tolerant außer A0/A1)", "adcBits": 14, "adcRef": 3.3, "ref": "MCU1", "strom": "max. 20 mA je Pin (STM32), Logik 3,3 V", "mpu": "Qualcomm QRB2210 (Linux)" }, "status": "STM32U585 + QRB2210 · 3,3 V", "farbe": "#13343f", "w": 68.58, "h": 53.34, "umriss": [[1, 0], [65.04, 0], [66.04, 1], [66.04, 2.54], [68.58, 5.08], [68.58, 37.85], [66.04, 40.39], [66.04, 51.82], [64.52, 53.34], [1, 53.34], [0, 52.34], [0, 1], [1, 0]], "loecher": [[66.04, 35.56, 3.2], [66.04, 7.62, 3.2], [15.24, 50.8, 3.2], [13.97, 2.54, 3.2]], "pins": [{ "id": "D0", "typ": "io", "port": "B", "bit": 7, "arduino": 0, "f": ["digital", "uart", "int"], "alt": "PB7 / USART1_RX / TIM4_CH2", "info": "Empfangsleitung der UART an D0/D1.", "irq": "EXTI7", "intern": "EXTI-Leitung 7: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "x": 63.5, "y": 50.8, "leiste": "JDIGITAL1", "chip": "F5", "chipPos": [44.97, 12.4], "chipUnten": true, "key": "D0" }, { "id": "D1", "typ": "io", "port": "B", "bit": 6, "arduino": 1, "f": ["digital", "uart", "int"], "alt": "PB6 / USART1_TX / TIM4_CH1", "info": "Sendeleitung der UART an D0/D1.", "irq": "EXTI6", "intern": "EXTI-Leitung 6: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "x": 60.96, "y": 50.8, "leiste": "JDIGITAL1", "chip": "B5", "chipPos": [44.97, 14.4], "chipUnten": true, "key": "D1" }, { "id": "D2", "typ": "io", "port": "B", "bit": 3, "arduino": 2, "f": ["digital", "int"], "alt": "PB3 / TIM2_CH2", "info": "Digitaler Pin.", "irq": "EXTI3", "intern": "EXTI-Leitung 3: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "x": 58.42, "y": 50.8, "leiste": "JDIGITAL1", "chip": "D6", "chipPos": [44.47, 13.4], "chipUnten": true, "key": "D2" }, { "id": "D3", "typ": "io", "port": "B", "bit": 0, "arduino": 3, "f": ["digital", "pwm", "int"], "alt": "PB0 / TIM3_CH3 / OPAMP2_OUT", "info": "PWM-Ausgang.", "irq": "EXTI0", "intern": "EXTI-Leitung 0: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "timer": "TIM3_CH3", "x": 55.88, "y": 50.8, "leiste": "JDIGITAL1", "chip": "K5", "chipPos": [44.97, 10.4], "chipUnten": true, "key": "D3" }, { "id": "D4", "typ": "io", "port": "A", "bit": 12, "arduino": 4, "f": ["digital", "int"], "alt": "PA12 / FDCAN1_TX", "info": "Digitaler Pin, alternativ CAN-TX.", "irq": "EXTI12", "intern": "EXTI-Leitung 12: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "x": 53.34, "y": 50.8, "leiste": "JDIGITAL1", "chip": "F13", "chipPos": [40.97, 12.4], "chipUnten": true, "key": "D4" }, { "id": "D5", "typ": "io", "port": "A", "bit": 11, "arduino": 5, "f": ["digital", "pwm", "int"], "alt": "PA11 / TIM1_CH4 / FDCAN1_RX", "info": "PWM-Ausgang, alternativ CAN-RX.", "irq": "EXTI11", "intern": "EXTI-Leitung 11: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "timer": "TIM1_CH4", "x": 50.8, "y": 50.8, "leiste": "JDIGITAL1", "chip": "G13", "chipPos": [40.97, 11.9], "chipUnten": true, "key": "D5" }, { "id": "D6", "typ": "io", "port": "B", "bit": 1, "arduino": 6, "f": ["digital", "pwm", "int"], "alt": "PB1 / TIM3_CH4", "info": "PWM-Ausgang.", "irq": "EXTI1", "intern": "EXTI-Leitung 1: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "timer": "TIM3_CH4", "x": 48.26, "y": 50.8, "leiste": "JDIGITAL1", "chip": "N5", "chipPos": [44.97, 8.9], "chipUnten": true, "key": "D6" }, { "id": "D7", "typ": "io", "port": "B", "bit": 2, "arduino": 7, "f": ["digital", "int"], "alt": "PB2", "info": "Digitaler Pin.", "irq": "EXTI2", "intern": "EXTI-Leitung 2: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "x": 45.72, "y": 50.8, "leiste": "JDIGITAL1", "chip": "L5", "chipPos": [44.97, 9.9], "chipUnten": true, "key": "D7" }, { "id": "D8", "typ": "io", "port": "B", "bit": 4, "arduino": 8, "f": ["digital", "int"], "alt": "PB4 / TIM3_CH1", "info": "Digitaler Pin.", "irq": "EXTI4", "intern": "EXTI-Leitung 4: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "x": 41.66, "y": 50.8, "leiste": "JDIGITAL1", "chip": "B6", "chipPos": [44.47, 14.4], "chipUnten": true, "key": "D8" }, { "id": "D9", "typ": "io", "port": "B", "bit": 8, "arduino": 9, "f": ["digital", "pwm", "int"], "alt": "PB8 / TIM4_CH3", "info": "PWM-Ausgang.", "irq": "EXTI8", "intern": "EXTI-Leitung 8: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "timer": "TIM4_CH3", "x": 39.12, "y": 50.8, "leiste": "JDIGITAL1", "chip": "E5", "chipPos": [44.97, 12.9], "chipUnten": true, "key": "D9" }, { "id": "D10", "typ": "io", "port": "B", "bit": 9, "arduino": 10, "f": ["digital", "pwm", "spi", "int"], "alt": "SS / PB9 / TIM4_CH4", "info": "SPI-Chip-Select und PWM.", "irq": "EXTI9", "intern": "EXTI-Leitung 9: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "timer": "TIM4_CH4", "x": 36.58, "y": 50.8, "leiste": "JDIGITAL1", "chip": "D5", "chipPos": [44.97, 13.4], "chipUnten": true, "key": "D10" }, { "id": "D11", "typ": "io", "port": "B", "bit": 15, "arduino": 11, "f": ["digital", "pwm", "spi", "int"], "alt": "MOSI / PB15 / TIM1_CH3N", "info": "SPI2: MOSI – Daten zum Slave. Auch PWM.", "irq": "EXTI15", "intern": "EXTI-Leitung 15: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "timer": "TIM1_CH3N", "x": 34.04, "y": 50.8, "leiste": "JDIGITAL1", "chip": "L11", "chipPos": [41.97, 9.9], "chipUnten": true, "key": "D11" }, { "id": "D12", "typ": "io", "port": "B", "bit": 14, "arduino": 12, "f": ["digital", "spi", "int"], "alt": "MISO / PB14", "info": "SPI2: MISO – Daten vom Slave.", "irq": "EXTI14", "intern": "EXTI-Leitung 14: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "x": 31.5, "y": 50.8, "leiste": "JDIGITAL1", "chip": "M12", "chipPos": [41.47, 9.4], "chipUnten": true, "key": "D12" }, { "id": "D13", "typ": "io", "port": "B", "bit": 13, "arduino": 13, "f": ["digital", "spi", "int"], "alt": "SCK / PB13", "info": "SPI2: Takt SCK.", "irq": "EXTI13", "intern": "EXTI-Leitung 13: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "x": 28.96, "y": 50.8, "leiste": "JDIGITAL1", "chip": "N13", "chipPos": [40.97, 8.9], "chipUnten": true, "key": "D13" }, { "typ": "power", "f": ["power"], "id": "GND", "key": "GND_O", "alt": "Masse", "info": "Masse (0 V).", "x": 26.42, "y": 50.8, "leiste": "JDIGITAL1" }, { "typ": "power", "f": ["power"], "id": "AREF", "key": "AREF", "alt": "Analog-Referenz", "info": "Referenzspannung des ADC (MCU_VREF+).", "x": 23.88, "y": 50.8, "leiste": "JDIGITAL1" }, { "id": "SDA", "typ": "io", "port": "B", "bit": 11, "arduino": 20, "f": ["digital", "i2c", "int"], "alt": "D20 / PB11 / I2C2_SDA", "info": "I²C-Daten (Wire) – beim UNO Q ein eigener Pin D20, nicht mit A4 verbunden.", "irq": "EXTI11", "intern": "EXTI-Leitung 11: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "x": 21.34, "y": 50.8, "leiste": "JDIGITAL1", "chip": "L9", "chipPos": [42.97, 9.9], "chipUnten": true, "key": "SDA" }, { "id": "SCL", "typ": "io", "port": "B", "bit": 10, "arduino": 21, "f": ["digital", "i2c", "int"], "alt": "D21 / PB10 / I2C2_SCL", "info": "I²C-Takt (Wire) – eigener Pin D21, nicht mit A5 verbunden.", "irq": "EXTI10", "intern": "EXTI-Leitung 10: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "x": 18.8, "y": 50.8, "leiste": "JDIGITAL1", "chip": "K9", "chipPos": [42.97, 10.4], "chipUnten": true, "key": "SCL" }, { "typ": "power", "f": ["power"], "id": "BOOT", "key": "BOOT", "alt": "BOOT0 des MCU", "info": "Boot-Pin des STM32: beim Reset HIGH startet der eingebaute ST-Bootloader.", "x": 27.94, "y": 2.54, "leiste": "JANALOG1" }, { "typ": "power", "f": ["power"], "id": "IOREF", "key": "IOREF", "alt": "I/O-Referenz (3,3 V)", "info": "Zeigt Shields die Logikspannung an: beim UNO Q 3,3 V!", "x": 30.48, "y": 2.54, "leiste": "JANALOG1" }, { "typ": "power", "f": ["power"], "id": "RESET", "key": "RESET", "alt": "RESET des MCU", "info": "Setzt den Mikrocontroller STM32 zurück (nicht den Linux-Prozessor).", "x": 33.02, "y": 2.54, "leiste": "JANALOG1" }, { "typ": "power", "f": ["power"], "id": "3V3", "key": "3V3", "alt": "3,3 V", "info": "3,3-V-Versorgung.", "x": 35.56, "y": 2.54, "leiste": "JANALOG1" }, { "typ": "power", "f": ["power"], "id": "5V", "key": "5V", "alt": "5 V", "info": "5 V aus USB-C oder dem Schaltregler.", "x": 38.1, "y": 2.54, "leiste": "JANALOG1" }, { "typ": "power", "f": ["power"], "id": "GND", "key": "GND_U1", "alt": "Masse", "info": "Masse (0 V).", "x": 40.64, "y": 2.54, "leiste": "JANALOG1" }, { "typ": "power", "f": ["power"], "id": "GND", "key": "GND_U2", "alt": "Masse", "info": "Masse (0 V).", "x": 43.18, "y": 2.54, "leiste": "JANALOG1" }, { "typ": "power", "f": ["power"], "id": "VIN", "key": "VIN", "alt": "Eingangsspannung 7 … 24 V", "info": "Versorgung über den eingebauten 5-V-Schaltregler.", "x": 45.72, "y": 2.54, "leiste": "JANALOG1" }, { "id": "A0", "typ": "io", "port": "A", "bit": 4, "arduino": 14, "f": ["digital", "analog", "int"], "alt": "PA4 / DAC1_OUT1", "info": "Analog-Eingang 0 und DAC-Ausgang. Achtung: nicht 5-V-tolerant!", "irq": "EXTI4", "intern": "EXTI-Leitung 4: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "adc": 0, "x": 50.8, "y": 2.54, "leiste": "JANALOG1", "chip": "N1", "chipPos": [46.97, 8.9], "chipUnten": true, "key": "A0" }, { "id": "A1", "typ": "io", "port": "A", "bit": 5, "arduino": 15, "f": ["digital", "analog", "int"], "alt": "PA5 / DAC1_OUT2 / TIM2_CH1", "info": "Analog-Eingang 1 und DAC-Ausgang. Achtung: nicht 5-V-tolerant!", "irq": "EXTI5", "intern": "EXTI-Leitung 5: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "adc": 1, "x": 53.34, "y": 2.54, "leiste": "JANALOG1", "chip": "K4", "chipPos": [45.47, 10.4], "chipUnten": true, "key": "A1" }, { "id": "A2", "typ": "io", "port": "A", "bit": 6, "arduino": 16, "f": ["digital", "analog", "int"], "alt": "PA6 / OPAMP2+ / TIM3_CH1", "info": "Analog-Eingang 2, auch Eingang + des Operationsverstärkers.", "irq": "EXTI6", "intern": "EXTI-Leitung 6: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "adc": 2, "x": 55.88, "y": 2.54, "leiste": "JANALOG1", "chip": "N4", "chipPos": [45.47, 8.9], "chipUnten": true, "key": "A2" }, { "id": "A3", "typ": "io", "port": "A", "bit": 7, "arduino": 17, "f": ["digital", "analog", "int"], "alt": "PA7 / OPAMP2− / TIM3_CH2", "info": "Analog-Eingang 3, auch Eingang − des Operationsverstärkers.", "irq": "EXTI7", "intern": "EXTI-Leitung 7: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "adc": 3, "x": 58.42, "y": 2.54, "leiste": "JANALOG1", "chip": "J5", "chipPos": [44.97, 10.9], "chipUnten": true, "key": "A3" }, { "id": "A4", "typ": "io", "port": "C", "bit": 1, "arduino": 18, "f": ["digital", "analog", "i2c", "int"], "alt": "PC1 / I2C3_SDA", "info": "Analog-Eingang 4, auch SDA eines zweiten I²C-Busses (I2C3).", "irq": "EXTI1", "intern": "EXTI-Leitung 1: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "adc": 4, "x": 60.96, "y": 2.54, "leiste": "JANALOG1", "chip": "J3", "chipPos": [45.97, 10.9], "chipUnten": true, "key": "A4" }, { "id": "A5", "typ": "io", "port": "C", "bit": 0, "arduino": 19, "f": ["digital", "analog", "i2c", "int"], "alt": "PC0 / I2C3_SCL", "info": "Analog-Eingang 5, auch SCL von I2C3.", "irq": "EXTI0", "intern": "EXTI-Leitung 0: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "adc": 5, "x": 63.5, "y": 2.54, "leiste": "JANALOG1", "chip": "J2", "chipPos": [46.47, 10.9], "chipUnten": true, "key": "A5" }, { "id": "MISO", "typ": "io", "port": "C", "bit": 2, "f": ["spi"], "alt": "JSPI 1 – MISO / PC2", "info": "SPI-Stecker JSPI Pin 1: MISO. Nutzt denselben SPI2-Baustein wie D11 … D13 – nicht gleichzeitig verwenden.", "irq": "EXTI2", "intern": "EXTI-Leitung 2: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "key": "ICSP1", "icsp": 1, "x": 63.67, "y": 30.49, "leiste": "JSPI1", "chip": "J4", "chipPos": [45.47, 10.9], "chipUnten": true }, { "id": "SCK", "typ": "io", "port": "D", "bit": 1, "f": ["spi"], "alt": "JSPI 3 – SCK / PD1", "info": "SPI-Stecker JSPI Pin 3: SCK. Nutzt denselben SPI2-Baustein wie D11 … D13 – nicht gleichzeitig verwenden.", "irq": "EXTI1", "intern": "EXTI-Leitung 1: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "key": "ICSP3", "icsp": 3, "x": 63.67, "y": 27.95, "leiste": "JSPI1", "chip": "F6", "chipPos": [44.47, 12.4], "chipUnten": true }, { "id": "MOSI", "typ": "io", "port": "C", "bit": 3, "f": ["spi"], "alt": "JSPI 4 – MOSI / PC3", "info": "SPI-Stecker JSPI Pin 4: MOSI. Nutzt denselben SPI2-Baustein wie D11 … D13 – nicht gleichzeitig verwenden.", "irq": "EXTI3", "intern": "EXTI-Leitung 3: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "key": "ICSP4", "icsp": 4, "x": 66.21, "y": 27.95, "leiste": "JSPI1", "chip": "K1", "chipPos": [46.97, 10.4], "chipUnten": true }, { "typ": "power", "f": ["power"], "id": "5V", "key": "ICSP2", "icsp": 2, "alt": "JSPI 2 – 5 V", "info": "5 V.", "x": 66.21, "y": 30.49, "leiste": "JSPI1" }, { "typ": "power", "f": ["power"], "id": "RST", "key": "ICSP5", "icsp": 5, "alt": "JSPI 5 – RESET", "info": "Reset des MCU.", "x": 63.67, "y": 25.41, "leiste": "JSPI1" }, { "typ": "power", "f": ["power"], "id": "GND", "key": "ICSP6", "icsp": 6, "alt": "JSPI 6 – GND", "info": "Masse.", "x": 66.21, "y": 25.41, "leiste": "JSPI1" }, { "id": "QW-SDA", "typ": "io", "port": "D", "bit": 13, "f": ["i2c"], "alt": "Qwiic SDA / PD13 / I2C4", "info": "SDA am Qwiic-Stecker (I2C4, 3,3 V) für Qwiic-/STEMMA-QT-Sensoren.", "irq": "EXTI13", "intern": "EXTI-Leitung 13: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "klein": true, "x": 63.48, "y": 14.85, "leiste": "QWIIC1", "chip": "K12", "chipPos": [41.47, 10.4], "chipUnten": true, "key": "QW-SDA" }, { "id": "QW-SCL", "typ": "io", "port": "D", "bit": 12, "f": ["i2c"], "alt": "Qwiic SCL / PD12 / I2C4", "info": "SCL am Qwiic-Stecker (I2C4, 3,3 V) für Qwiic-/STEMMA-QT-Sensoren.", "irq": "EXTI12", "intern": "EXTI-Leitung 12: Flanke in EXTI->RTSR1/FTSR1, freigeben in EXTI->IMR1", "klein": true, "x": 63.48, "y": 15.85, "leiste": "QWIIC1", "chip": "K10", "chipPos": [42.47, 10.4], "chipUnten": true, "key": "QW-SCL" }], "parts": [{ "ref": "ANT1", "titel": "Antenne", "text": "Eingebaute Antenne für WLAN und Bluetooth.", "bb": [3.5, 15.21, 4, 16.21], "art": "antenne", "unten": false }, { "ref": "C1001", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VPH_PWR gegen Masse.", "bb": [47.8, 38.48, 48.62, 38.79], "art": "kondensator", "unten": false }, { "ref": "C1002", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VPH_PWR gegen Masse.", "bb": [47.09, 37.69, 48.62, 38.25], "art": "kondensator", "unten": false }, { "ref": "C1003", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VPH_PWR gegen Masse.", "bb": [48.87, 31.38, 49.43, 32.91], "art": "kondensator", "unten": false }, { "ref": "C1004", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VPH_PWR gegen Masse.", "bb": [49.67, 32.1, 49.97, 32.91], "art": "kondensator", "unten": false }, { "ref": "C1005", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0070 gegen Masse.", "bb": [48.09, 29.03, 49.61, 29.68], "art": "kondensator", "unten": false }, { "ref": "C1006", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0070 gegen Masse.", "bb": [46.24, 29.03, 47.77, 29.68], "art": "kondensator", "unten": false }, { "ref": "C1007", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0070 gegen Masse.", "bb": [46.24, 30.04, 47.77, 30.69], "art": "kondensator", "unten": false }, { "ref": "C1008", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0070 gegen Masse.", "bb": [48.09, 30.04, 49.61, 30.69], "art": "kondensator", "unten": false }, { "ref": "C1009", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S4A_2P04V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [49.88, 29.28, 51.4, 29.93], "art": "kondensator", "unten": false }, { "ref": "C1010", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S4A_2P04V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [51.72, 28.29, 53.24, 28.94], "art": "kondensator", "unten": false }, { "ref": "C1011", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S4A_2P04V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [49.88, 28.29, 51.4, 28.94], "art": "kondensator", "unten": false }, { "ref": "C1012", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S4A_2P04V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [51.72, 29.27, 53.24, 29.92], "art": "kondensator", "unten": false }, { "ref": "C1101", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [30.65, 14.99, 31.47, 15.29], "art": "kondensator", "unten": true }, { "ref": "C1102", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [31.62, 18.28, 32.44, 18.58], "art": "kondensator", "unten": true }, { "ref": "C1103", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [33.52, 18.75, 34.34, 19.05], "art": "kondensator", "unten": true }, { "ref": "C1104", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [36.42, 14.43, 37.24, 14.73], "art": "kondensator", "unten": true }, { "ref": "C1105", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal N20519216 gegen Masse.", "bb": [32.03, 16.81, 32.33, 17.63], "art": "kondensator", "unten": true }, { "ref": "C1106", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal N20518421 gegen Masse.", "bb": [36.11, 18.82, 36.93, 19.12], "art": "kondensator", "unten": true }, { "ref": "C1201", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal SM_RESIN_N_R gegen Masse.", "bb": [41.86, 22.85, 42.68, 23.15], "art": "kondensator", "unten": false }, { "ref": "C1202", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal SPMI_CLK_R gegen Masse.", "bb": [43.58, 21.84, 44.4, 22.14], "art": "kondensator", "unten": false }, { "ref": "C1203", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal SPMI_DATA_R gegen Masse.", "bb": [46.05, 22.32, 46.87, 22.62], "art": "kondensator", "unten": false }, { "ref": "C1601", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal WLAN_RX_I_P gegen Masse.", "bb": [18.49, 18.95, 18.8, 19.76], "art": "kondensator", "unten": false }, { "ref": "C1602", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal WLAN_RX_I_M gegen Masse.", "bb": [18.49, 17.91, 18.8, 18.72], "art": "kondensator", "unten": false }, { "ref": "C1603", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal WLAN_RX_Q_P gegen Masse.", "bb": [18.49, 9.02, 18.8, 9.83], "art": "kondensator", "unten": false }, { "ref": "C1604", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal WLAN_RX_Q_M gegen Masse.", "bb": [18.49, 7.95, 18.8, 8.76], "art": "kondensator", "unten": false }, { "ref": "C1701", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [35.46, 30.22, 36.27, 30.53], "art": "kondensator", "unten": true }, { "ref": "C1702", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VREF_MSM_1P25V gegen Masse.", "bb": [36.51, 24.53, 37.32, 24.84], "art": "kondensator", "unten": true }, { "ref": "C1703", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VREF_MSM_1P25V gegen Masse.", "bb": [36.51, 25.17, 37.32, 25.47], "art": "kondensator", "unten": true }, { "ref": "C1704", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0018 gegen Masse.", "bb": [33.32, 26.25, 33.63, 27.06], "art": "kondensator", "unten": true }, { "ref": "C1705", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [38.72, 25.75, 39.38, 27.27], "art": "kondensator", "unten": true }, { "ref": "C1706", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [44.2, 39.01, 45.72, 39.66], "art": "kondensator", "unten": false }, { "ref": "C1707", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [39.29, 27.6, 39.94, 29.12], "art": "kondensator", "unten": true }, { "ref": "C1708", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [44.2, 40.05, 45.72, 40.7], "art": "kondensator", "unten": false }, { "ref": "C1709", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [35.99, 27.11, 36.29, 27.92], "art": "kondensator", "unten": true }, { "ref": "C1710", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [35.98, 28.12, 36.28, 28.94], "art": "kondensator", "unten": true }, { "ref": "C1711", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [36.48, 29.36, 36.78, 30.18], "art": "kondensator", "unten": true }, { "ref": "C1712", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [35.46, 29.7, 36.28, 30], "art": "kondensator", "unten": true }, { "ref": "C1713", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [36.53, 27.84, 36.83, 28.65], "art": "kondensator", "unten": true }, { "ref": "C1714", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [37.61, 26.71, 37.91, 27.53], "art": "kondensator", "unten": true }, { "ref": "C1715", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [37.07, 27.84, 37.37, 28.65], "art": "kondensator", "unten": true }, { "ref": "C1716", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [35.46, 29.14, 36.27, 29.45], "art": "kondensator", "unten": true }, { "ref": "C1717", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [35.45, 27.11, 35.75, 27.92], "art": "kondensator", "unten": true }, { "ref": "C1718", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [37.61, 28.82, 38.43, 29.12], "art": "kondensator", "unten": true }, { "ref": "C1719", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [35.45, 28.12, 35.75, 28.94], "art": "kondensator", "unten": true }, { "ref": "C1720", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [37.07, 26.76, 37.37, 27.57], "art": "kondensator", "unten": true }, { "ref": "C1721", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [38.15, 26.69, 38.45, 27.5], "art": "kondensator", "unten": true }, { "ref": "C1722", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.9, 27.7, 35.2, 28.52], "art": "kondensator", "unten": true }, { "ref": "C1723", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [38.48, 27.74, 38.79, 28.56], "art": "kondensator", "unten": true }, { "ref": "C1724", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [36.53, 26.76, 36.83, 27.57], "art": "kondensator", "unten": true }, { "ref": "C1725", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S1A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [37.86, 27.76, 38.17, 28.57], "art": "kondensator", "unten": true }, { "ref": "C1727", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [36.63, 31.92, 36.93, 32.74], "art": "kondensator", "unten": true }, { "ref": "C1728", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [30.23, 28.63, 31.05, 28.93], "art": "kondensator", "unten": true }, { "ref": "C1729", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [33.38, 30.63, 33.69, 31.44], "art": "kondensator", "unten": true }, { "ref": "C1730", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [34.43, 30.63, 34.74, 31.44], "art": "kondensator", "unten": true }, { "ref": "C1731", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [35.61, 31.93, 35.91, 32.75], "art": "kondensator", "unten": true }, { "ref": "C1732", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [32.34, 28.34, 32.64, 29.16], "art": "kondensator", "unten": true }, { "ref": "C1733", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [32.91, 31.96, 33.21, 32.78], "art": "kondensator", "unten": true }, { "ref": "C1734", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [32.84, 28.34, 33.15, 29.16], "art": "kondensator", "unten": true }, { "ref": "C1735", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [33.89, 28.54, 34.2, 29.35], "art": "kondensator", "unten": true }, { "ref": "C1736", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [34.94, 30.63, 35.24, 31.44], "art": "kondensator", "unten": true }, { "ref": "C1737", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [31.29, 30.99, 32.1, 31.3], "art": "kondensator", "unten": true }, { "ref": "C1738", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [33.43, 32.69, 34.24, 33], "art": "kondensator", "unten": true }, { "ref": "C1739", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [32.3, 30.41, 32.61, 31.22], "art": "kondensator", "unten": true }, { "ref": "C1740", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [31.29, 28.34, 31.59, 29.16], "art": "kondensator", "unten": true }, { "ref": "C1741", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [31.8, 28.34, 32.1, 29.16], "art": "kondensator", "unten": true }, { "ref": "C1742", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [35.45, 31.29, 36.27, 31.59], "art": "kondensator", "unten": true }, { "ref": "C1743", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [35.99, 26.09, 36.29, 26.9], "art": "kondensator", "unten": true }, { "ref": "C1801", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [38.5, 33.74, 39.15, 35.26], "art": "kondensator", "unten": true }, { "ref": "C1802", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [29.65, 25.89, 30.3, 27.41], "art": "kondensator", "unten": true }, { "ref": "C1803", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [44.23, 35.72, 45.75, 36.37], "art": "kondensator", "unten": false }, { "ref": "C1804", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [44.23, 36.75, 45.75, 37.41], "art": "kondensator", "unten": false }, { "ref": "C1805", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [31.63, 27.29, 31.93, 28.11], "art": "kondensator", "unten": true }, { "ref": "C1806", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [32.31, 27.3, 32.62, 28.11], "art": "kondensator", "unten": true }, { "ref": "C1807", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [33.36, 27.48, 34.18, 27.78], "art": "kondensator", "unten": true }, { "ref": "C1808", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [32.83, 29.4, 33.13, 30.21], "art": "kondensator", "unten": true }, { "ref": "C1809", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.42, 29.53, 34.73, 30.34], "art": "kondensator", "unten": true }, { "ref": "C1810", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [32.37, 31.68, 32.67, 32.49], "art": "kondensator", "unten": true }, { "ref": "C1811", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.46, 31.68, 34.77, 32.49], "art": "kondensator", "unten": true }, { "ref": "C1812", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [32.83, 30.49, 33.13, 31.31], "art": "kondensator", "unten": true }, { "ref": "C1813", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [32.83, 27.3, 33.13, 28.11], "art": "kondensator", "unten": true }, { "ref": "C1814", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [33.35, 29.61, 33.66, 30.43], "art": "kondensator", "unten": true }, { "ref": "C1815", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.97, 31.71, 35.28, 32.52], "art": "kondensator", "unten": true }, { "ref": "C1816", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [33.9, 29.94, 34.21, 30.75], "art": "kondensator", "unten": true }, { "ref": "C1817", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [36.5, 30.9, 36.8, 31.71], "art": "kondensator", "unten": true }, { "ref": "C1818", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [31.29, 30.46, 32.1, 30.77], "art": "kondensator", "unten": true }, { "ref": "C1819", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [32.32, 29.37, 32.62, 30.18], "art": "kondensator", "unten": true }, { "ref": "C1820", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [31.29, 29.37, 32.1, 29.68], "art": "kondensator", "unten": true }, { "ref": "C1821", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [33.42, 31.65, 33.72, 32.46], "art": "kondensator", "unten": true }, { "ref": "C1822", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [31.29, 29.93, 32.1, 30.24], "art": "kondensator", "unten": true }, { "ref": "C1823", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S2A_0P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.95, 29.27, 35.26, 30.09], "art": "kondensator", "unten": true }, { "ref": "C1824", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L8A_1P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.39, 27.65, 34.7, 28.46], "art": "kondensator", "unten": true }, { "ref": "C1825", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L8A_1P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.41, 28.74, 35.22, 29.04], "art": "kondensator", "unten": true }, { "ref": "C1826", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L9A_1P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.91, 26.06, 35.72, 26.36], "art": "kondensator", "unten": true }, { "ref": "C1827", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L9A_1P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.91, 26.57, 35.72, 26.87], "art": "kondensator", "unten": true }, { "ref": "C1828", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L9A_1P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.38, 27.12, 35.19, 27.42], "art": "kondensator", "unten": true }, { "ref": "C1829", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.9, 25.04, 35.2, 25.85], "art": "kondensator", "unten": true }, { "ref": "C1830", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0069 gegen Masse.", "bb": [37.18, 34.13, 37.99, 34.44], "art": "kondensator", "unten": true }, { "ref": "C1831", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0069 gegen Masse.", "bb": [31.01, 33.69, 31.82, 33.99], "art": "kondensator", "unten": true }, { "ref": "C1833", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [30.52, 27.58, 30.82, 28.4], "art": "kondensator", "unten": true }, { "ref": "C1834", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [36.83, 26.2, 37.64, 26.5], "art": "kondensator", "unten": true }, { "ref": "C1835", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [35.46, 30.76, 36.27, 31.07], "art": "kondensator", "unten": true }, { "ref": "C1836", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [37.7, 33.11, 38.01, 33.92], "art": "kondensator", "unten": true }, { "ref": "C1837", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [30.25, 30.2, 31.06, 30.5], "art": "kondensator", "unten": true }, { "ref": "C1838", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [38.65, 28.95, 38.96, 29.76], "art": "kondensator", "unten": true }, { "ref": "C1839", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [36.16, 32.96, 36.46, 33.77], "art": "kondensator", "unten": true }, { "ref": "C1840", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [35.41, 25.04, 35.71, 25.85], "art": "kondensator", "unten": true }, { "ref": "C1841", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [36.83, 25.69, 37.64, 25.99], "art": "kondensator", "unten": true }, { "ref": "C1842", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [38.23, 33.12, 39.04, 33.42], "art": "kondensator", "unten": true }, { "ref": "C1843", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VREF_MSM_1P25V gegen Masse.", "bb": [35.94, 25.05, 36.25, 25.86], "art": "kondensator", "unten": true }, { "ref": "C1844", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [37.54, 29.36, 38.36, 29.67], "art": "kondensator", "unten": true }, { "ref": "C1845", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0053 gegen Masse.", "bb": [30.3, 32.06, 31.12, 32.36], "art": "kondensator", "unten": true }, { "ref": "C1846", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0053 gegen Masse.", "bb": [31.32, 31.55, 32.13, 31.85], "art": "kondensator", "unten": true }, { "ref": "C1847", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0053 gegen Masse.", "bb": [31.32, 32.06, 32.13, 32.36], "art": "kondensator", "unten": true }, { "ref": "C1848", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0053 gegen Masse.", "bb": [31.07, 32.63, 31.88, 32.94], "art": "kondensator", "unten": true }, { "ref": "C1849", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [33.37, 28.57, 33.68, 29.38], "art": "kondensator", "unten": true }, { "ref": "C1850", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [35.62, 32.96, 35.92, 33.77], "art": "kondensator", "unten": true }, { "ref": "C1851", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L4A_2P96V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.25, 25.03, 34.55, 25.84], "art": "kondensator", "unten": true }, { "ref": "C1901", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [36.51, 28.86, 37.32, 29.16], "art": "kondensator", "unten": true }, { "ref": "C1902", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [32.08, 32.69, 32.39, 33.51], "art": "kondensator", "unten": true }, { "ref": "C1903", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [36.12, 31.92, 36.42, 32.74], "art": "kondensator", "unten": true }, { "ref": "C1904", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L6A_0P9V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [38.13, 29.99, 38.94, 30.29], "art": "kondensator", "unten": true }, { "ref": "C1905", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0005 gegen Masse.", "bb": [30.24, 29.68, 31.05, 29.98], "art": "kondensator", "unten": true }, { "ref": "C1906", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0005 gegen Masse.", "bb": [30.24, 29.14, 31.05, 29.44], "art": "kondensator", "unten": true }, { "ref": "C1907", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0005 gegen Masse.", "bb": [37.49, 29.91, 37.8, 30.72], "art": "kondensator", "unten": true }, { "ref": "C1908", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0005 gegen Masse.", "bb": [36.48, 30.38, 37.29, 30.69], "art": "kondensator", "unten": true }, { "ref": "C1909", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0005 gegen Masse.", "bb": [38, 30.51, 38.82, 30.81], "art": "kondensator", "unten": true }, { "ref": "C1910", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [36.99, 29.36, 37.29, 30.18], "art": "kondensator", "unten": true }, { "ref": "C1911", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [33.84, 26.07, 34.14, 26.88], "art": "kondensator", "unten": true }, { "ref": "C1912", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [33.36, 28.01, 34.17, 28.31], "art": "kondensator", "unten": true }, { "ref": "C1913", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [30.78, 30.98, 31.08, 31.79], "art": "kondensator", "unten": true }, { "ref": "C1914", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [33.94, 31.6, 34.25, 32.41], "art": "kondensator", "unten": true }, { "ref": "C1915", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L6A_0P9V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [33.8, 33.2, 34.1, 34.02], "art": "kondensator", "unten": true }, { "ref": "C1916", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L6A_0P9V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [33.27, 33.21, 33.57, 34.03], "art": "kondensator", "unten": true }, { "ref": "C1917", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.35, 26.08, 34.65, 26.89], "art": "kondensator", "unten": true }, { "ref": "C1918", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [33.71, 25.02, 34.02, 25.84], "art": "kondensator", "unten": true }, { "ref": "C1919", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [32.69, 25.2, 32.99, 26.01], "art": "kondensator", "unten": true }, { "ref": "C1920", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [32.15, 25.2, 32.45, 26.01], "art": "kondensator", "unten": true }, { "ref": "C1921", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [31.61, 25.2, 31.91, 26.01], "art": "kondensator", "unten": true }, { "ref": "C1922", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0005 gegen Masse.", "bb": [31.26, 26.76, 32.08, 27.07], "art": "kondensator", "unten": true }, { "ref": "C1923", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0005 gegen Masse.", "bb": [31.26, 26.22, 32.08, 26.53], "art": "kondensator", "unten": true }, { "ref": "C1924", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0005 gegen Masse.", "bb": [32.28, 26.78, 33.09, 27.09], "art": "kondensator", "unten": true }, { "ref": "C1925", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [37.08, 32.99, 37.38, 33.81], "art": "kondensator", "unten": true }, { "ref": "C1926", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L12A_0P9V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [37.73, 32.08, 38.03, 32.9], "art": "kondensator", "unten": true }, { "ref": "C1927", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L12A_0P9V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [37.15, 31.96, 37.46, 32.77], "art": "kondensator", "unten": true }, { "ref": "C1928", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L12A_0P9V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [38.24, 32.08, 38.54, 32.9], "art": "kondensator", "unten": true }, { "ref": "C1929", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L12A_0P9V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [38.75, 32.08, 39.05, 32.9], "art": "kondensator", "unten": true }, { "ref": "C1930", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [38.03, 31.02, 38.33, 31.84], "art": "kondensator", "unten": true }, { "ref": "C1931", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L12A_0P9V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [38.77, 31.2, 39.59, 31.51], "art": "kondensator", "unten": true }, { "ref": "C1932", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [37.51, 30.95, 37.82, 31.76], "art": "kondensator", "unten": true }, { "ref": "C1933", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0077 gegen Masse.", "bb": [37, 30.9, 37.31, 31.71], "art": "kondensator", "unten": true }, { "ref": "C1934", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0005 gegen Masse.", "bb": [34.31, 33.37, 34.62, 34.18], "art": "kondensator", "unten": true }, { "ref": "C1935", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L10A_1P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [29.76, 31.53, 30.57, 31.84], "art": "kondensator", "unten": true }, { "ref": "C1936", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [32.76, 33.21, 33.06, 34.03], "art": "kondensator", "unten": true }, { "ref": "C1937", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [30.72, 33.17, 31.53, 33.48], "art": "kondensator", "unten": true }, { "ref": "C1938", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.59, 32.85, 35.4, 33.16], "art": "kondensator", "unten": true }, { "ref": "C1939", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [33.2, 25.19, 33.5, 26], "art": "kondensator", "unten": true }, { "ref": "C1940", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [32.28, 26.23, 33.09, 26.53], "art": "kondensator", "unten": true }, { "ref": "C2101", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal EMMC1_VDDI gegen Masse.", "bb": [39.22, 22.25, 40.04, 22.55], "art": "kondensator", "unten": true }, { "ref": "C2102", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal EMMC1_VDDI gegen Masse.", "bb": [39.22, 22.85, 40.04, 23.15], "art": "kondensator", "unten": true }, { "ref": "C2103", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0041 gegen Masse.", "bb": [48.19, 33.47, 48.49, 34.29], "art": "kondensator", "unten": true }, { "ref": "C2104", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0041 gegen Masse.", "bb": [47.55, 33.47, 47.86, 34.29], "art": "kondensator", "unten": true }, { "ref": "C2105", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0041 gegen Masse.", "bb": [48.82, 33.47, 49.13, 34.29], "art": "kondensator", "unten": true }, { "ref": "C2106", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L14A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [44.85, 33.93, 45.15, 34.74], "art": "kondensator", "unten": true }, { "ref": "C2107", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L14A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [45.48, 33.93, 45.79, 34.74], "art": "kondensator", "unten": true }, { "ref": "C2201", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [29.35, 37.6, 29.66, 38.41], "art": "kondensator", "unten": true }, { "ref": "C2202", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [28.67, 40.55, 29.49, 40.85], "art": "kondensator", "unten": true }, { "ref": "C2203", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [34.88, 33.39, 35.18, 34.21], "art": "kondensator", "unten": true }, { "ref": "C2204", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [40.77, 38.01, 41.08, 38.83], "art": "kondensator", "unten": true }, { "ref": "C2205", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [40.33, 42.88, 41.14, 43.18], "art": "kondensator", "unten": true }, { "ref": "C2206", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [39.02, 37.47, 39.33, 38.29], "art": "kondensator", "unten": true }, { "ref": "C2207", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [38.04, 44.63, 38.34, 45.44], "art": "kondensator", "unten": true }, { "ref": "C2208", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [29.96, 39.13, 30.26, 39.94], "art": "kondensator", "unten": true }, { "ref": "C2209", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0069 gegen Masse.", "bb": [32.03, 36.97, 32.33, 37.78], "art": "kondensator", "unten": true }, { "ref": "C2210", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0069 gegen Masse.", "bb": [34.07, 34.39, 34.37, 35.21], "art": "kondensator", "unten": true }, { "ref": "C2211", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0069 gegen Masse.", "bb": [33.46, 45.81, 33.76, 46.62], "art": "kondensator", "unten": true }, { "ref": "C2212", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0069 gegen Masse.", "bb": [36.48, 46.06, 37.29, 46.36], "art": "kondensator", "unten": true }, { "ref": "C2213", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0069 gegen Masse.", "bb": [40.9, 39.86, 41.2, 40.67], "art": "kondensator", "unten": true }, { "ref": "C2214", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0069 gegen Masse.", "bb": [35.24, 46.03, 36.05, 46.33], "art": "kondensator", "unten": true }, { "ref": "C2215", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [39.16, 45.26, 39.81, 46.78], "art": "kondensator", "unten": true }, { "ref": "C2216", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0069 gegen Masse.", "bb": [35.87, 36.46, 36.18, 37.27], "art": "kondensator", "unten": true }, { "ref": "C2217", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [37.05, 39.7, 37.35, 40.51], "art": "kondensator", "unten": true }, { "ref": "C2218", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [30.02, 37.06, 30.33, 37.87], "art": "kondensator", "unten": true }, { "ref": "C2219", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [31.07, 39.76, 31.38, 40.58], "art": "kondensator", "unten": true }, { "ref": "C2220", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [37.37, 36.52, 37.67, 37.33], "art": "kondensator", "unten": true }, { "ref": "C2501", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal MCU_VCAP gegen Masse.", "bb": [46.32, 16.16, 46.7, 16.97], "art": "kondensator", "unten": true }, { "ref": "C2502", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [36.62, 13.02, 38.14, 13.66], "art": "kondensator", "unten": true }, { "ref": "C2503", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [47.17, 16.43, 47.98, 16.74], "art": "kondensator", "unten": true }, { "ref": "C2504", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [42.54, 15.95, 43.36, 16.26], "art": "kondensator", "unten": true }, { "ref": "C2505", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [47.17, 16.99, 47.98, 17.3], "art": "kondensator", "unten": true }, { "ref": "C2506", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [47.98, 11.76, 48.29, 12.57], "art": "kondensator", "unten": true }, { "ref": "C2507", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [43.6, 7.03, 43.91, 7.84], "art": "kondensator", "unten": true }, { "ref": "C2508", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [43.07, 7.03, 43.38, 7.84], "art": "kondensator", "unten": true }, { "ref": "C2509", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [41.05, 15.98, 41.86, 16.28], "art": "kondensator", "unten": true }, { "ref": "C2510", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [36.42, 14.96, 37.24, 15.26], "art": "kondensator", "unten": true }, { "ref": "C2511", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [38.83, 14.46, 39.65, 14.76], "art": "kondensator", "unten": true }, { "ref": "C2512", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [40.56, 7.49, 41.38, 7.8], "art": "kondensator", "unten": true }, { "ref": "C2513", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [42.54, 16.51, 43.36, 16.81], "art": "kondensator", "unten": true }, { "ref": "C2514", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [39.55, 9.52, 39.85, 10.34], "art": "kondensator", "unten": true }, { "ref": "C2515", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [44.5, 16.75, 45.32, 17.05], "art": "kondensator", "unten": true }, { "ref": "C2516", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [44.42, 16.15, 45.24, 16.46], "art": "kondensator", "unten": true }, { "ref": "C2517", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [46.51, 7.57, 47.32, 7.87], "art": "kondensator", "unten": true }, { "ref": "C2518", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [46.51, 6.98, 47.32, 7.29], "art": "kondensator", "unten": true }, { "ref": "C2519", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [38.83, 15, 39.65, 15.3], "art": "kondensator", "unten": true }, { "ref": "C2520", "titel": "Kondensator", "text": "Abblockkondensator an MCU_VREF+: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [48.11, 8.89, 48.92, 9.19], "art": "kondensator", "unten": true }, { "ref": "C2521", "titel": "Kondensator", "text": "Abblockkondensator an MCU_VREF+: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [48.11, 8.33, 48.92, 8.64], "art": "kondensator", "unten": true }, { "ref": "C2522", "titel": "Kondensator", "text": "Lastkondensator am Quarz: bestimmt zusammen mit dem Quarz die genaue Schwingfrequenz.", "bb": [49.26, 10.51, 49.57, 11.33], "art": "kondensator", "unten": true }, { "ref": "C2523", "titel": "Kondensator", "text": "Lastkondensator am Quarz: bestimmt zusammen mit dem Quarz die genaue Schwingfrequenz.", "bb": [49.26, 9.4, 49.57, 10.21], "art": "kondensator", "unten": true }, { "ref": "C2524", "titel": "Kondensator", "text": "Abblockkondensator an VCOIN: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [48.07, 15.66, 48.89, 15.97], "art": "kondensator", "unten": true }, { "ref": "C2525", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal MCU_VCAP gegen Masse.", "bb": [41.71, 7.43, 42.52, 7.81], "art": "kondensator", "unten": true }, { "ref": "C2526", "titel": "Kondensator", "text": "Abblockkondensator an VCOIN: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [48.07, 15, 48.89, 15.3], "art": "kondensator", "unten": true }, { "ref": "C2527", "titel": "Kondensator", "text": "Lastkondensator am Quarz: bestimmt zusammen mit dem Quarz die genaue Schwingfrequenz.", "bb": [49.3, 12.85, 49.61, 13.67], "art": "kondensator", "unten": true }, { "ref": "C2528", "titel": "Kondensator", "text": "Lastkondensator am Quarz: bestimmt zusammen mit dem Quarz die genaue Schwingfrequenz.", "bb": [49.3, 13.89, 49.61, 14.71], "art": "kondensator", "unten": true }, { "ref": "C2529", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [22.54, 43.82, 22.84, 44.64], "art": "kondensator", "unten": true }, { "ref": "C2601", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [10.23, 42.84, 11.04, 43.15], "art": "kondensator", "unten": false }, { "ref": "C2602", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [10.23, 42.31, 11.04, 42.61], "art": "kondensator", "unten": false }, { "ref": "C2603", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [8.3, 28.5, 9.12, 28.8], "art": "kondensator", "unten": false }, { "ref": "C2604", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [8.3, 29.05, 9.12, 29.35], "art": "kondensator", "unten": false }, { "ref": "C2605", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal PHONE_ON_N gegen Masse.", "bb": [11.26, 47.89, 11.56, 48.71], "art": "kondensator", "unten": false }, { "ref": "C2607", "titel": "Kondensator", "text": "Abblockkondensator an 5V_USB_VBUS: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [3.68, 43.05, 4.24, 44.57], "art": "kondensator", "unten": false }, { "ref": "C2608", "titel": "Kondensator", "text": "Abblockkondensator an 5V_USB_VBUS: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [4.25, 29.49, 4.81, 31.02], "art": "kondensator", "unten": false }, { "ref": "C2609", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [10.08, 44.54, 10.39, 45.35], "art": "kondensator", "unten": false }, { "ref": "C2610", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [61.85, 13, 62.15, 13.82], "art": "kondensator", "unten": false }, { "ref": "C2611", "titel": "Kondensator", "text": "Abblockkondensator an 5V_SYS: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [62.67, 39.15, 63.49, 39.45], "art": "kondensator", "unten": false }, { "ref": "C2614", "titel": "Kondensator", "text": "Abblockkondensator an MCU_VREF+: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [24.46, 46.04, 25.28, 46.34], "art": "kondensator", "unten": true }, { "ref": "C2615", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [29.46, 7.42, 29.77, 8.23], "art": "kondensator", "unten": true }, { "ref": "C2616", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [30.28, 6.65, 31.09, 6.96], "art": "kondensator", "unten": true }, { "ref": "C2617", "titel": "Kondensator", "text": "Abblockkondensator an 5V_SYS: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [37.9, 6.53, 38.71, 6.83], "art": "kondensator", "unten": true }, { "ref": "C2618", "titel": "Kondensator", "text": "Abblockkondensator an DC_IN: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [10.21, 5.4, 11.73, 5.96], "art": "kondensator", "unten": true }, { "ref": "C2619", "titel": "Kondensator", "text": "Abblockkondensator an DC_IN: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [10.21, 6.34, 11.73, 6.9], "art": "kondensator", "unten": true }, { "ref": "C2620", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [7.78, 9.54, 8.08, 10.36], "art": "kondensator", "unten": true }, { "ref": "C2621", "titel": "Kondensator", "text": "Abblockkondensator an 5V_SYS: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [54.34, 11.2, 55.16, 11.5], "art": "kondensator", "unten": true }, { "ref": "C2622", "titel": "Kondensator", "text": "Abblockkondensator an 5V_SYS: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [54.35, 11.85, 55.17, 12.15], "art": "kondensator", "unten": true }, { "ref": "C2623", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [53.34, 20.75, 53.64, 21.57], "art": "kondensator", "unten": true }, { "ref": "C2624", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [54.79, 17.5, 55.09, 18.31], "art": "kondensator", "unten": true }, { "ref": "C2625", "titel": "Kondensator", "text": "Abblockkondensator an VCOIN: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [61.46, 6.45, 62.28, 6.75], "art": "kondensator", "unten": true }, { "ref": "C2626", "titel": "Kondensator", "text": "Abblockkondensator an VBAT: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [54.33, 7.96, 54.63, 8.78], "art": "kondensator", "unten": true }, { "ref": "C2627", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [9.77, 31.59, 10.07, 32.41], "art": "kondensator", "unten": false }, { "ref": "C2628", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [10.28, 31.59, 10.58, 32.41], "art": "kondensator", "unten": false }, { "ref": "C2629", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [6.22, 44.1, 7.04, 44.4], "art": "kondensator", "unten": false }, { "ref": "C2630", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [6.21, 43.3, 7.03, 43.6], "art": "kondensator", "unten": false }, { "ref": "C2631", "titel": "Kondensator", "text": "Abblockkondensator an DC_IN: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [23.72, 4.53, 24.28, 6.05], "art": "kondensator", "unten": true }, { "ref": "C2632", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal EAR_M_R gegen Masse.", "bb": [50.28, 45.77, 51.1, 46.07], "art": "kondensator", "unten": false }, { "ref": "C2633", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal EAR_P_R gegen Masse.", "bb": [49.25, 45.77, 50.07, 46.07], "art": "kondensator", "unten": false }, { "ref": "C2701", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal SOC_LED1_RED_B gegen Masse.", "bb": [36.47, 42.05, 37.29, 42.35], "art": "kondensator", "unten": true }, { "ref": "C2702", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal SOC_LED1_GRN_B gegen Masse.", "bb": [35.03, 43.89, 35.33, 44.71], "art": "kondensator", "unten": true }, { "ref": "C2703", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal SOC_LED1_BLU_B gegen Masse.", "bb": [33.97, 40.75, 34.79, 41.05], "art": "kondensator", "unten": true }, { "ref": "C2704", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal SOC_LED2_RED_B gegen Masse.", "bb": [33.03, 38.39, 33.33, 39.21], "art": "kondensator", "unten": true }, { "ref": "C2705", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal SOC_LED2_GRN_B gegen Masse.", "bb": [36.57, 38.35, 37.39, 38.65], "art": "kondensator", "unten": true }, { "ref": "C2706", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal SOC_LED2_BLU_B gegen Masse.", "bb": [36.47, 40.85, 37.29, 41.15], "art": "kondensator", "unten": true }, { "ref": "C2801", "titel": "Kondensator", "text": "Abblockkondensator an 5V_SYS: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [23.53, 13.85, 24.09, 15.37], "art": "kondensator", "unten": true }, { "ref": "C2802", "titel": "Kondensator", "text": "Abblockkondensator an 5V_SYS: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [24.68, 14.34, 24.98, 15.16], "art": "kondensator", "unten": true }, { "ref": "C2803", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [28.42, 13.69, 29.24, 14], "art": "kondensator", "unten": true }, { "ref": "C2804", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [25.11, 9.13, 27.36, 10.08], "art": "kondensator", "unten": true }, { "ref": "C2805", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [31.65, 12.06, 31.95, 12.88], "art": "kondensator", "unten": true }, { "ref": "C2806", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [32.23, 12.06, 32.54, 12.88], "art": "kondensator", "unten": true }, { "ref": "C2807", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [36.98, 12.08, 37.8, 12.38], "art": "kondensator", "unten": true }, { "ref": "C2808", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal LDO1_PG gegen Masse.", "bb": [26.08, 16.14, 27.6, 16.7], "art": "kondensator", "unten": true }, { "ref": "C2809", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [33.17, 8.31, 35.42, 9.26], "art": "kondensator", "unten": true }, { "ref": "C2810", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [26.31, 4.31, 28.87, 5.83], "art": "kondensator", "unten": false }, { "ref": "C2811", "titel": "Kondensator", "text": "Abblockkondensator an 5V_BUCK_C: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [27.7, 6.44, 29.22, 9], "art": "kondensator", "unten": false }, { "ref": "C2812", "titel": "Kondensator", "text": "Abblockkondensator an 5V_BUCK_VIN: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [23.96, 4.31, 25.48, 4.87], "art": "kondensator", "unten": false }, { "ref": "C2813", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [25.09, 10.19, 25.91, 10.49], "art": "kondensator", "unten": false }, { "ref": "C2814", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [22.63, 5.98, 23.45, 6.28], "art": "kondensator", "unten": false }, { "ref": "C2815", "titel": "Kondensator", "text": "Abblockkondensator an 5V_BUCK_OUT: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [20.2, 16.2, 22.45, 17.16], "art": "kondensator", "unten": false }, { "ref": "C2816", "titel": "Kondensator", "text": "Abblockkondensator an 5V_BUCK_OUT: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [20.73, 15.21, 22.25, 15.77], "art": "kondensator", "unten": false }, { "ref": "C2901", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L10A_1P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [8.55, 4.49, 9.37, 4.79], "art": "kondensator", "unten": false }, { "ref": "C2907", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [10.7, 22.91, 11.01, 23.72], "art": "kondensator", "unten": false }, { "ref": "C2909", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [9.73, 4.49, 10.55, 4.79], "art": "kondensator", "unten": false }, { "ref": "C2911", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L22A_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [12.61, 22.89, 14.13, 23.54], "art": "kondensator", "unten": false }, { "ref": "C2912", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L22A_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [14.72, 22.89, 15.54, 23.19], "art": "kondensator", "unten": false }, { "ref": "C2921", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal WLAN_TX_I_M gegen Masse.", "bb": [18.49, 14.63, 18.8, 15.44], "art": "kondensator", "unten": false }, { "ref": "C2922", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal WLAN_TX_I_P gegen Masse.", "bb": [18.49, 15.67, 18.8, 16.48], "art": "kondensator", "unten": false }, { "ref": "C2923", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal WLAN_TX_Q_P gegen Masse.", "bb": [18.49, 12.32, 18.8, 13.13], "art": "kondensator", "unten": false }, { "ref": "C2924", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal WLAN_TX_Q_M gegen Masse.", "bb": [18.49, 11.28, 18.8, 12.09], "art": "kondensator", "unten": false }, { "ref": "C3001", "titel": "Kondensator", "text": "Abblockkondensator an AVDD3P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [12.24, 34.43, 13.05, 34.74], "art": "kondensator", "unten": false }, { "ref": "C3002", "titel": "Kondensator", "text": "Abblockkondensator an AVDD3P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [12.24, 35.02, 13.05, 35.32], "art": "kondensator", "unten": false }, { "ref": "C3003", "titel": "Kondensator", "text": "Abblockkondensator an AVDD3P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [12.24, 35.58, 13.05, 35.88], "art": "kondensator", "unten": false }, { "ref": "C3004", "titel": "Kondensator", "text": "Abblockkondensator an DVDD1P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [15.35, 38.16, 16.17, 38.46], "art": "kondensator", "unten": true }, { "ref": "C3005", "titel": "Kondensator", "text": "Abblockkondensator an DVDD1P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [15.35, 38.72, 16.17, 39.02], "art": "kondensator", "unten": true }, { "ref": "C3006", "titel": "Kondensator", "text": "Abblockkondensator an DVDD1P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [15.36, 37.65, 16.18, 37.95], "art": "kondensator", "unten": true }, { "ref": "C3007", "titel": "Kondensator", "text": "Abblockkondensator an AVDD1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [17.88, 34.43, 18.7, 34.73], "art": "kondensator", "unten": true }, { "ref": "C3008", "titel": "Kondensator", "text": "Abblockkondensator an AVDD1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [17.95, 34.95, 18.25, 35.77], "art": "kondensator", "unten": true }, { "ref": "C3009", "titel": "Kondensator", "text": "Abblockkondensator an AVDD1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [17.44, 34.95, 17.74, 35.77], "art": "kondensator", "unten": true }, { "ref": "C3010", "titel": "Kondensator", "text": "Abblockkondensator an AVDD1P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [12.19, 37.62, 13, 37.92], "art": "kondensator", "unten": false }, { "ref": "C3011", "titel": "Kondensator", "text": "Abblockkondensator an AVDD1P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [12.19, 37.08, 13, 37.39], "art": "kondensator", "unten": false }, { "ref": "C3012", "titel": "Kondensator", "text": "Abblockkondensator an AVDD1P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [12.19, 36.5, 13, 36.8], "art": "kondensator", "unten": false }, { "ref": "C3013", "titel": "Kondensator", "text": "Abblockkondensator an DVDD1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [15.01, 36.19, 15.83, 36.49], "art": "kondensator", "unten": true }, { "ref": "C3014", "titel": "Kondensator", "text": "Abblockkondensator an DVDD1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [16.91, 35.43, 17.21, 36.25], "art": "kondensator", "unten": true }, { "ref": "C3015", "titel": "Kondensator", "text": "Abblockkondensator an DVDD1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [15.01, 36.7, 15.83, 37], "art": "kondensator", "unten": true }, { "ref": "C3016", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VCONN_IN gegen Masse.", "bb": [18.01, 31.72, 19.53, 32.28], "art": "kondensator", "unten": false }, { "ref": "C3017", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VCONN_IN gegen Masse.", "bb": [18.29, 33.1, 19.1, 33.4], "art": "kondensator", "unten": false }, { "ref": "C3018", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VCONN_IN gegen Masse.", "bb": [18.29, 32.56, 19.1, 32.87], "art": "kondensator", "unten": false }, { "ref": "C3019", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [10.42, 35.55, 11.23, 35.85], "art": "kondensator", "unten": false }, { "ref": "C3020", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [10.42, 36.09, 11.23, 36.39], "art": "kondensator", "unten": false }, { "ref": "C3021", "titel": "Kondensator", "text": "Lastkondensator am Quarz: bestimmt zusammen mit dem Quarz die genaue Schwingfrequenz.", "bb": [14.94, 32.36, 15.75, 32.66], "art": "kondensator", "unten": false }, { "ref": "C3022", "titel": "Kondensator", "text": "Lastkondensator am Quarz: bestimmt zusammen mit dem Quarz die genaue Schwingfrequenz.", "bb": [13.84, 32.36, 14.66, 32.66], "art": "kondensator", "unten": false }, { "ref": "C3025", "titel": "Kondensator", "text": "Abblockkondensator an PWR_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [7.59, 26.92, 7.9, 27.74], "art": "kondensator", "unten": false }, { "ref": "C3026", "titel": "Kondensator", "text": "Abblockkondensator an AVDD3P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [11.35, 28.45, 12.17, 28.75], "art": "kondensator", "unten": false }, { "ref": "C3027", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal MUX_RESET_N gegen Masse.", "bb": [11.45, 38.92, 12.97, 39.58], "art": "kondensator", "unten": false }, { "ref": "C3028", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal MUX_POWER_EN gegen Masse.", "bb": [15.01, 35.67, 15.83, 35.97], "art": "kondensator", "unten": true }, { "ref": "C501", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [48.34, 42.53, 49.14, 42.91], "art": "kondensator", "unten": false }, { "ref": "C502", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal CDC_CP_VNEG gegen Masse.", "bb": [48.67, 43.13, 49.48, 43.44], "art": "kondensator", "unten": false }, { "ref": "C503", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal CDC_PA_VNEG gegen Masse.", "bb": [49.69, 43.14, 50.5, 43.44], "art": "kondensator", "unten": false }, { "ref": "C504", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [47.8, 40.98, 48.62, 41.28], "art": "kondensator", "unten": false }, { "ref": "C505", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S4A_2P04V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [50.85, 42.52, 51.16, 43.33], "art": "kondensator", "unten": false }, { "ref": "C506", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S4A_2P04V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [47.8, 41.51, 48.62, 41.82], "art": "kondensator", "unten": false }, { "ref": "C507", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal HPH_R gegen Masse.", "bb": [51.36, 42.52, 51.67, 43.33], "art": "kondensator", "unten": false }, { "ref": "C508", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal HPH_REF gegen Masse.", "bb": [51.89, 42.52, 52.19, 43.33], "art": "kondensator", "unten": false }, { "ref": "C509", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal HPH_L gegen Masse.", "bb": [52.41, 42.52, 52.71, 43.33], "art": "kondensator", "unten": false }, { "ref": "C510", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal MIC2_INN gegen Masse.", "bb": [51.36, 43.67, 51.67, 44.48], "art": "kondensator", "unten": false }, { "ref": "C511", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal MIC2_INP gegen Masse.", "bb": [51.89, 43.67, 52.2, 44.48], "art": "kondensator", "unten": false }, { "ref": "C512", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal MIC2_BIAS gegen Masse.", "bb": [50.83, 43.69, 51.14, 44.51], "art": "kondensator", "unten": false }, { "ref": "C513", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [53.82, 26.77, 54.13, 27.59], "art": "kondensator", "unten": true }, { "ref": "C514", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [53.29, 26.77, 53.59, 27.59], "art": "kondensator", "unten": true }, { "ref": "C601", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal USB_VBUS_IN gegen Masse.", "bb": [58.13, 39.96, 58.69, 41.48], "art": "kondensator", "unten": false }, { "ref": "C602", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal USB_VBUS_IN gegen Masse.", "bb": [56.9, 39.93, 57.2, 40.74], "art": "kondensator", "unten": false }, { "ref": "C603", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal USB_VBUS_IN gegen Masse.", "bb": [57.42, 39.93, 57.73, 40.74], "art": "kondensator", "unten": false }, { "ref": "C604", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VPH_PWR gegen Masse.", "bb": [56.3, 45.91, 56.86, 47.44], "art": "kondensator", "unten": false }, { "ref": "C605", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VPH_PWR gegen Masse.", "bb": [55.47, 45.91, 56.03, 47.43], "art": "kondensator", "unten": false }, { "ref": "C606", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VPH_PWR gegen Masse.", "bb": [54.64, 45.91, 55.2, 47.43], "art": "kondensator", "unten": false }, { "ref": "C607", "titel": "Kondensator", "text": "Abblockkondensator an VBAT: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [51.72, 44.74, 53.24, 45.4], "art": "kondensator", "unten": false }, { "ref": "C608", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal USB_IN_MID gegen Masse.", "bb": [56.3, 40.99, 57.82, 41.55], "art": "kondensator", "unten": false }, { "ref": "C609", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [54.41, 43.2, 55.23, 43.51], "art": "kondensator", "unten": false }, { "ref": "C610", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VRG_CHG gegen Masse.", "bb": [59.1, 40.3, 59.91, 40.61], "art": "kondensator", "unten": false }, { "ref": "C701", "titel": "Kondensator", "text": "Lastkondensator am Quarz: bestimmt zusammen mit dem Quarz die genaue Schwingfrequenz.", "bb": [57.02, 31.83, 57.84, 32.13], "art": "kondensator", "unten": false }, { "ref": "C702", "titel": "Kondensator", "text": "Lastkondensator am Quarz: bestimmt zusammen mit dem Quarz die genaue Schwingfrequenz.", "bb": [58.27, 34.01, 59.08, 34.32], "art": "kondensator", "unten": false }, { "ref": "C703", "titel": "Kondensator", "text": "Lastkondensator am Quarz: bestimmt zusammen mit dem Quarz die genaue Schwingfrequenz.", "bb": [58.93, 32.49, 59.74, 32.79], "art": "kondensator", "unten": false }, { "ref": "C704", "titel": "Kondensator", "text": "Abblockkondensator an VREG_XO: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [56.54, 34.13, 57.36, 34.43], "art": "kondensator", "unten": false }, { "ref": "C705", "titel": "Kondensator", "text": "Abblockkondensator an VREG_RFCLK2: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [56.95, 34.69, 57.25, 35.51], "art": "kondensator", "unten": false }, { "ref": "C706", "titel": "Kondensator", "text": "Abblockkondensator an VREG_RFCLK: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [56.39, 34.69, 56.69, 35.51], "art": "kondensator", "unten": false }, { "ref": "C707", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal WCN_RFCLK2 gegen Masse.", "bb": [55.38, 28.61, 55.68, 29.43], "art": "kondensator", "unten": false }, { "ref": "C708", "titel": "Kondensator", "text": "Abblockkondensator an VCOIN: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [45.33, 42.95, 45.98, 44.47], "art": "kondensator", "unten": false }, { "ref": "C709", "titel": "Kondensator", "text": "Abblockkondensator an VCOIN: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [45.33, 44.86, 45.98, 46.38], "art": "kondensator", "unten": false }, { "ref": "C710", "titel": "Kondensator", "text": "Abblockkondensator an VCOIN: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [46.35, 44.86, 47, 46.38], "art": "kondensator", "unten": false }, { "ref": "C711", "titel": "Kondensator", "text": "Abblockkondensator an VCOIN: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [46.35, 42.95, 47, 44.47], "art": "kondensator", "unten": false }, { "ref": "C712", "titel": "Kondensator", "text": "Abblockkondensator an VCOIN: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [47.36, 44.86, 48.01, 46.38], "art": "kondensator", "unten": false }, { "ref": "C713", "titel": "Kondensator", "text": "Abblockkondensator an VCOIN: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [47.36, 42.95, 48.01, 44.47], "art": "kondensator", "unten": false }, { "ref": "C714", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal PM_AVDD_BYP gegen Masse.", "bb": [53.41, 31.22, 53.71, 32.03], "art": "kondensator", "unten": false }, { "ref": "C715", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal PM_DVDD_BYP gegen Masse.", "bb": [53.91, 31.22, 54.22, 32.03], "art": "kondensator", "unten": false }, { "ref": "C716", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal PM_REF_BYP gegen Masse.", "bb": [54.42, 31.49, 55.24, 31.79], "art": "kondensator", "unten": false }, { "ref": "C717", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VREF_LPDDR3 gegen Masse.", "bb": [58.48, 36.25, 59.29, 36.55], "art": "kondensator", "unten": false }, { "ref": "C718", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VREF_MSM_1P25V gegen Masse.", "bb": [57.41, 38.35, 58.22, 38.65], "art": "kondensator", "unten": false }, { "ref": "C719", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0018 gegen Masse.", "bb": [52.76, 30.56, 53.58, 30.86], "art": "kondensator", "unten": false }, { "ref": "C720", "titel": "Kondensator", "text": "Keramikkondensator zur Entstörung bzw. Kopplung von Signalen.", "bb": [55.93, 28.59, 56.23, 29.4], "art": "kondensator", "unten": false }, { "ref": "C721", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal WLAN_XO_CLK gegen Masse.", "bb": [55.93, 27.55, 56.23, 28.36], "art": "kondensator", "unten": false }, { "ref": "C801", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0070 gegen Masse.", "bb": [49.61, 37.99, 50.43, 38.3], "art": "kondensator", "unten": true }, { "ref": "C802", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0070 gegen Masse.", "bb": [50.74, 36.34, 51.05, 37.15], "art": "kondensator", "unten": true }, { "ref": "C803", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0070 gegen Masse.", "bb": [52.86, 34.43, 53.16, 35.24], "art": "kondensator", "unten": true }, { "ref": "C804", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0070 gegen Masse.", "bb": [52.35, 34.43, 52.66, 35.24], "art": "kondensator", "unten": true }, { "ref": "C805", "titel": "Kondensator", "text": "Abblockkondensator an VREG_S4A_2P04V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [57.43, 35.74, 58.24, 36.04], "art": "kondensator", "unten": false }, { "ref": "C806", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [47.97, 33.94, 48.62, 35.46], "art": "kondensator", "unten": false }, { "ref": "C807", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0071 gegen Masse.", "bb": [47.02, 33.94, 47.67, 35.46], "art": "kondensator", "unten": false }, { "ref": "C808", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0069 gegen Masse.", "bb": [46.91, 41, 47.56, 42.52], "art": "kondensator", "unten": false }, { "ref": "C809", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0069 gegen Masse.", "bb": [45.89, 41, 46.54, 42.52], "art": "kondensator", "unten": false }, { "ref": "C810", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [43.49, 37.69, 45.01, 38.34], "art": "kondensator", "unten": false }, { "ref": "C811", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L3A_0P6V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [45.28, 37.7, 46.8, 38.35], "art": "kondensator", "unten": false }, { "ref": "C812", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L4A_2P96V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [56.35, 37.8, 57.16, 38.11], "art": "kondensator", "unten": false }, { "ref": "C813", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0005 gegen Masse.", "bb": [54.28, 32.28, 54.58, 33.1], "art": "kondensator", "unten": false }, { "ref": "C814", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L6A_0P9V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [54.79, 32.28, 55.09, 33.1], "art": "kondensator", "unten": false }, { "ref": "C815", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0053 gegen Masse.", "bb": [53.77, 32.28, 54.08, 33.1], "art": "kondensator", "unten": false }, { "ref": "C816", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L8A_1P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [52.37, 31.72, 53.19, 32.03], "art": "kondensator", "unten": false }, { "ref": "C817", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L9A_1P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [52.76, 32.28, 53.06, 33.1], "art": "kondensator", "unten": false }, { "ref": "C818", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L10A_1P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [52.37, 31.19, 53.19, 31.5], "art": "kondensator", "unten": false }, { "ref": "C819", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L11A_1P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [53.26, 32.28, 53.57, 33.1], "art": "kondensator", "unten": false }, { "ref": "C820", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L12A_0P9V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [55.3, 32.28, 55.6, 33.1], "art": "kondensator", "unten": false }, { "ref": "C821", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L13A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [57.44, 37.29, 58.25, 37.6], "art": "kondensator", "unten": false }, { "ref": "C822", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L14A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [56.35, 37.29, 57.16, 37.6], "art": "kondensator", "unten": false }, { "ref": "C823", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [56.35, 36.25, 57.16, 36.56], "art": "kondensator", "unten": false }, { "ref": "C824", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L15A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [56.34, 35.74, 57.16, 36.04], "art": "kondensator", "unten": false }, { "ref": "C825", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L16A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [56.35, 36.78, 57.16, 37.08], "art": "kondensator", "unten": false }, { "ref": "C826", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L17A_3P0V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [56.35, 38.35, 57.16, 38.66], "art": "kondensator", "unten": false }, { "ref": "C827", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L18A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [56.32, 39.4, 57.13, 39.7], "art": "kondensator", "unten": false }, { "ref": "C828", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L19A_1P8V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [56.35, 38.87, 57.16, 39.17], "art": "kondensator", "unten": false }, { "ref": "C829", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0041 gegen Masse.", "bb": [57.41, 37.8, 58.22, 38.11], "art": "kondensator", "unten": false }, { "ref": "C830", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal m0077 gegen Masse.", "bb": [57.44, 36.78, 58.25, 37.08], "art": "kondensator", "unten": false }, { "ref": "C831", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L22A_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [57.39, 38.87, 58.2, 39.18], "art": "kondensator", "unten": false }, { "ref": "C832", "titel": "Kondensator", "text": "Abblockkondensator an VREG_L22A_3P3V: sitzt dicht am IC und fängt schnelle Stromspitzen ab, damit die Versorgung sauber bleibt.", "bb": [57.38, 39.4, 58.2, 39.71], "art": "kondensator", "unten": false }, { "ref": "C901", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal VPH_PWR gegen Masse.", "bb": [53, 36.11, 53.3, 36.92], "art": "kondensator", "unten": true }, { "ref": "C902", "titel": "Kondensator", "text": "Filterkondensator: glättet bzw. filtert das Signal USB_IN_MID gegen Masse.", "bb": [51.46, 37.13, 51.77, 37.95], "art": "kondensator", "unten": true }, { "ref": "D26001", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [20.72, 44.51, 21.33, 44.83], "art": "diode", "unten": true }, { "ref": "D26002", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [20.44, 43.36, 21.05, 43.68], "art": "diode", "unten": true }, { "ref": "D26003", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [10.71, 44.66, 11.03, 45.27], "art": "diode", "unten": false }, { "ref": "D26005", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [25.49, 44.21, 25.81, 44.81], "art": "diode", "unten": false }, { "ref": "D26006", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [25.49, 43.32, 25.81, 43.92], "art": "diode", "unten": false }, { "ref": "D26007", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [25.49, 42.44, 25.81, 43.04], "art": "diode", "unten": false }, { "ref": "D26008", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [25.12, 39.26, 25.44, 39.86], "art": "diode", "unten": false }, { "ref": "D26009", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [11.27, 47.02, 11.59, 47.62], "art": "diode", "unten": false }, { "ref": "D26017", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [62.8, 38.43, 63.41, 38.75], "art": "diode", "unten": false }, { "ref": "D26046", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [4.68, 28.87, 5.29, 29.19], "art": "diode", "unten": true }, { "ref": "D26047", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [5.58, 28.86, 6.19, 29.18], "art": "diode", "unten": true }, { "ref": "D26048", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [6.98, 31.21, 7.3, 31.82], "art": "diode", "unten": true }, { "ref": "D26049", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [6.99, 30.27, 7.31, 30.88], "art": "diode", "unten": true }, { "ref": "D26050", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [15.04, 12.4, 15.36, 13.02], "art": "diode", "unten": true }, { "ref": "D26051", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [15.02, 13.29, 15.34, 13.89], "art": "diode", "unten": true }, { "ref": "D26063", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [54.89, 28.72, 55.21, 29.34], "art": "diode", "unten": true }, { "ref": "D26064", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [54.88, 27.3, 55.2, 27.91], "art": "diode", "unten": true }, { "ref": "D26065", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [63.51, 21.98, 63.83, 22.59], "art": "diode", "unten": true }, { "ref": "D26066", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [63.51, 21, 63.83, 21.61], "art": "diode", "unten": true }, { "ref": "D26067", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [63.53, 20.1, 63.85, 20.71], "art": "diode", "unten": true }, { "ref": "D26069", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [61.97, 21.16, 62.29, 21.78], "art": "diode", "unten": true }, { "ref": "D26070", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [61.96, 20.22, 62.28, 20.84], "art": "diode", "unten": true }, { "ref": "D26071", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [61.96, 19.34, 62.28, 19.95], "art": "diode", "unten": true }, { "ref": "D26072", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [62.01, 18.46, 62.62, 18.78], "art": "diode", "unten": true }, { "ref": "D26073", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [61.99, 17.55, 62.6, 17.87], "art": "diode", "unten": true }, { "ref": "D26074", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [61.98, 15.55, 62.3, 16.16], "art": "diode", "unten": true }, { "ref": "D26075", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [61.98, 14.31, 62.3, 14.92], "art": "diode", "unten": true }, { "ref": "D26076", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [61.98, 12.99, 62.3, 13.6], "art": "diode", "unten": true }, { "ref": "D26087", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [54.68, 25.73, 55, 26.34], "art": "diode", "unten": true }, { "ref": "D26088", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [54.68, 24.51, 55, 25.12], "art": "diode", "unten": true }, { "ref": "D26089", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [54.7, 23.14, 55.02, 23.75], "art": "diode", "unten": true }, { "ref": "D26090", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [54.7, 22.22, 55.02, 22.84], "art": "diode", "unten": true }, { "ref": "D26091", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [54.47, 16.85, 55.07, 17.17], "art": "diode", "unten": true }, { "ref": "D26092", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [54.46, 15.54, 55.06, 15.86], "art": "diode", "unten": true }, { "ref": "D26093", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [54.46, 14.26, 55.06, 14.58], "art": "diode", "unten": true }, { "ref": "D26094", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [54.46, 12.99, 55.06, 13.31], "art": "diode", "unten": true }, { "ref": "D26097", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [54.49, 10.59, 55.1, 10.91], "art": "diode", "unten": true }, { "ref": "D26099", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [54.71, 20.62, 55.03, 21.23], "art": "diode", "unten": true }, { "ref": "D26100", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [61.57, 7.02, 62.17, 7.34], "art": "diode", "unten": true }, { "ref": "D26101", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [54.88, 8.05, 55.2, 8.67], "art": "diode", "unten": true }, { "ref": "D26102", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [5.28, 44.1, 5.93, 44.4], "art": "diode", "unten": false }, { "ref": "D26103", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [5.27, 43.3, 5.91, 43.6], "art": "diode", "unten": false }, { "ref": "D26104", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [9.3, 42.84, 9.6, 43.48], "art": "diode", "unten": false }, { "ref": "D26105", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [9.3, 41.94, 9.6, 42.59], "art": "diode", "unten": false }, { "ref": "D26201", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [22.5, 4.37, 22.94, 7.41], "art": "diode", "unten": true }, { "ref": "D27001", "titel": "LED-Matrix: LED 1", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [31.29, 18.51, 33.23, 20.44], "art": "led", "unten": false }, { "ref": "D27002", "titel": "LED-Matrix: LED 2", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [33.39, 18.51, 35.33, 20.44], "art": "led", "unten": false }, { "ref": "D27003", "titel": "LED-Matrix: LED 3", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [35.49, 18.51, 37.43, 20.44], "art": "led", "unten": false }, { "ref": "D27004", "titel": "LED-Matrix: LED 4", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [37.59, 18.51, 39.53, 20.44], "art": "led", "unten": false }, { "ref": "D27005", "titel": "LED-Matrix: LED 5", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [39.69, 18.51, 41.63, 20.44], "art": "led", "unten": false }, { "ref": "D27006", "titel": "LED-Matrix: LED 6", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [41.79, 18.51, 43.73, 20.44], "art": "led", "unten": false }, { "ref": "D27007", "titel": "LED-Matrix: LED 7", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [43.89, 18.51, 45.83, 20.44], "art": "led", "unten": false }, { "ref": "D27008", "titel": "LED-Matrix: LED 8", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [45.99, 18.51, 47.93, 20.44], "art": "led", "unten": false }, { "ref": "D27009", "titel": "LED-Matrix: LED 9", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [48.09, 18.51, 50.03, 20.44], "art": "led", "unten": false }, { "ref": "D27010", "titel": "LED-Matrix: LED 10", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [50.19, 18.51, 52.13, 20.44], "art": "led", "unten": false }, { "ref": "D27011", "titel": "LED-Matrix: LED 11", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [52.29, 18.51, 54.23, 20.44], "art": "led", "unten": false }, { "ref": "D27012", "titel": "LED-Matrix: LED 12", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [54.39, 18.51, 56.33, 20.44], "art": "led", "unten": false }, { "ref": "D27013", "titel": "LED-Matrix: LED 13", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [56.49, 18.51, 58.43, 20.44], "art": "led", "unten": false }, { "ref": "D27014", "titel": "LED-Matrix: LED 14", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [31.29, 16.51, 33.23, 18.44], "art": "led", "unten": false }, { "ref": "D27015", "titel": "LED-Matrix: LED 15", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [33.39, 16.51, 35.33, 18.44], "art": "led", "unten": false }, { "ref": "D27016", "titel": "LED-Matrix: LED 16", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [35.49, 16.51, 37.43, 18.44], "art": "led", "unten": false }, { "ref": "D27017", "titel": "LED-Matrix: LED 17", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [37.59, 16.51, 39.53, 18.44], "art": "led", "unten": false }, { "ref": "D27018", "titel": "LED-Matrix: LED 18", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [39.69, 16.51, 41.63, 18.44], "art": "led", "unten": false }, { "ref": "D27019", "titel": "LED-Matrix: LED 19", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [41.79, 16.51, 43.73, 18.44], "art": "led", "unten": false }, { "ref": "D27020", "titel": "LED-Matrix: LED 20", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [43.89, 16.51, 45.83, 18.44], "art": "led", "unten": false }, { "ref": "D27021", "titel": "LED-Matrix: LED 21", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [45.99, 16.51, 47.93, 18.44], "art": "led", "unten": false }, { "ref": "D27022", "titel": "LED-Matrix: LED 22", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [48.09, 16.51, 50.03, 18.44], "art": "led", "unten": false }, { "ref": "D27023", "titel": "LED-Matrix: LED 23", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [50.19, 16.51, 52.13, 18.44], "art": "led", "unten": false }, { "ref": "D27024", "titel": "LED-Matrix: LED 24", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [52.29, 16.51, 54.23, 18.44], "art": "led", "unten": false }, { "ref": "D27025", "titel": "LED-Matrix: LED 25", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [54.39, 16.51, 56.33, 18.44], "art": "led", "unten": false }, { "ref": "D27026", "titel": "LED-Matrix: LED 26", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [56.49, 16.51, 58.43, 18.44], "art": "led", "unten": false }, { "ref": "D27027", "titel": "LED-Matrix: LED 27", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [31.29, 14.51, 33.23, 16.44], "art": "led", "unten": false }, { "ref": "D27028", "titel": "LED-Matrix: LED 28", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [33.39, 14.51, 35.33, 16.44], "art": "led", "unten": false }, { "ref": "D27029", "titel": "LED-Matrix: LED 29", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [35.49, 14.51, 37.43, 16.44], "art": "led", "unten": false }, { "ref": "D27030", "titel": "LED-Matrix: LED 30", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [37.59, 14.51, 39.53, 16.44], "art": "led", "unten": false }, { "ref": "D27031", "titel": "LED-Matrix: LED 31", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [39.69, 14.51, 41.63, 16.44], "art": "led", "unten": false }, { "ref": "D27032", "titel": "LED-Matrix: LED 32", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [41.79, 14.51, 43.73, 16.44], "art": "led", "unten": false }, { "ref": "D27033", "titel": "LED-Matrix: LED 33", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [43.89, 14.51, 45.83, 16.44], "art": "led", "unten": false }, { "ref": "D27034", "titel": "LED-Matrix: LED 34", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [45.99, 14.51, 47.93, 16.44], "art": "led", "unten": false }, { "ref": "D27035", "titel": "LED-Matrix: LED 35", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [48.09, 14.51, 50.03, 16.44], "art": "led", "unten": false }, { "ref": "D27036", "titel": "LED-Matrix: LED 36", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [50.19, 14.51, 52.13, 16.44], "art": "led", "unten": false }, { "ref": "D27037", "titel": "LED-Matrix: LED 37", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [52.29, 14.51, 54.23, 16.44], "art": "led", "unten": false }, { "ref": "D27038", "titel": "LED-Matrix: LED 38", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [54.39, 14.51, 56.33, 16.44], "art": "led", "unten": false }, { "ref": "D27039", "titel": "LED-Matrix: LED 39", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [56.49, 14.51, 58.43, 16.44], "art": "led", "unten": false }, { "ref": "D27040", "titel": "LED-Matrix: LED 40", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [31.29, 12.51, 33.23, 14.44], "art": "led", "unten": false }, { "ref": "D27041", "titel": "LED-Matrix: LED 41", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [33.39, 12.51, 35.33, 14.44], "art": "led", "unten": false }, { "ref": "D27042", "titel": "LED-Matrix: LED 42", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [35.49, 12.51, 37.43, 14.44], "art": "led", "unten": false }, { "ref": "D27043", "titel": "LED-Matrix: LED 43", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [37.59, 12.51, 39.53, 14.44], "art": "led", "unten": false }, { "ref": "D27044", "titel": "LED-Matrix: LED 44", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [39.69, 12.51, 41.63, 14.44], "art": "led", "unten": false }, { "ref": "D27045", "titel": "LED-Matrix: LED 45", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [41.79, 12.51, 43.73, 14.44], "art": "led", "unten": false }, { "ref": "D27046", "titel": "LED-Matrix: LED 46", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [43.89, 12.51, 45.83, 14.44], "art": "led", "unten": false }, { "ref": "D27047", "titel": "LED-Matrix: LED 47", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [45.99, 12.51, 47.93, 14.44], "art": "led", "unten": false }, { "ref": "D27048", "titel": "LED-Matrix: LED 48", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [48.09, 12.51, 50.03, 14.44], "art": "led", "unten": false }, { "ref": "D27049", "titel": "LED-Matrix: LED 49", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [50.19, 12.51, 52.13, 14.44], "art": "led", "unten": false }, { "ref": "D27050", "titel": "LED-Matrix: LED 50", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [52.29, 12.51, 54.23, 14.44], "art": "led", "unten": false }, { "ref": "D27051", "titel": "LED-Matrix: LED 51", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [54.39, 12.51, 56.33, 14.44], "art": "led", "unten": false }, { "ref": "D27052", "titel": "LED-Matrix: LED 52", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [56.49, 12.51, 58.43, 14.44], "art": "led", "unten": false }, { "ref": "D27053", "titel": "LED-Matrix: LED 53", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [31.29, 10.51, 33.23, 12.44], "art": "led", "unten": false }, { "ref": "D27054", "titel": "LED-Matrix: LED 54", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [33.39, 10.51, 35.33, 12.44], "art": "led", "unten": false }, { "ref": "D27055", "titel": "LED-Matrix: LED 55", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [35.49, 10.51, 37.43, 12.44], "art": "led", "unten": false }, { "ref": "D27056", "titel": "LED-Matrix: LED 56", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [37.59, 10.51, 39.53, 12.44], "art": "led", "unten": false }, { "ref": "D27057", "titel": "LED-Matrix: LED 57", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [39.69, 10.51, 41.63, 12.44], "art": "led", "unten": false }, { "ref": "D27058", "titel": "LED-Matrix: LED 58", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [41.79, 10.51, 43.73, 12.44], "art": "led", "unten": false }, { "ref": "D27059", "titel": "LED-Matrix: LED 59", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [43.89, 10.51, 45.83, 12.44], "art": "led", "unten": false }, { "ref": "D27060", "titel": "LED-Matrix: LED 60", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [45.99, 10.51, 47.93, 12.44], "art": "led", "unten": false }, { "ref": "D27061", "titel": "LED-Matrix: LED 61", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [48.09, 10.51, 50.03, 12.44], "art": "led", "unten": false }, { "ref": "D27062", "titel": "LED-Matrix: LED 62", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [50.19, 10.51, 52.13, 12.44], "art": "led", "unten": false }, { "ref": "D27063", "titel": "LED-Matrix: LED 63", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [52.29, 10.51, 54.23, 12.44], "art": "led", "unten": false }, { "ref": "D27064", "titel": "LED-Matrix: LED 64", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [54.39, 10.51, 56.33, 12.44], "art": "led", "unten": false }, { "ref": "D27065", "titel": "LED-Matrix: LED 65", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [56.49, 10.51, 58.43, 12.44], "art": "led", "unten": false }, { "ref": "D27066", "titel": "LED-Matrix: LED 66", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [31.29, 8.51, 33.23, 10.44], "art": "led", "unten": false }, { "ref": "D27067", "titel": "LED-Matrix: LED 67", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [33.39, 8.51, 35.33, 10.44], "art": "led", "unten": false }, { "ref": "D27068", "titel": "LED-Matrix: LED 68", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [35.49, 8.51, 37.43, 10.44], "art": "led", "unten": false }, { "ref": "D27069", "titel": "LED-Matrix: LED 69", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [37.59, 8.51, 39.53, 10.44], "art": "led", "unten": false }, { "ref": "D27070", "titel": "LED-Matrix: LED 70", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [39.69, 8.51, 41.63, 10.44], "art": "led", "unten": false }, { "ref": "D27071", "titel": "LED-Matrix: LED 71", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [41.79, 8.51, 43.73, 10.44], "art": "led", "unten": false }, { "ref": "D27072", "titel": "LED-Matrix: LED 72", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [43.89, 8.51, 45.83, 10.44], "art": "led", "unten": false }, { "ref": "D27073", "titel": "LED-Matrix: LED 73", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [45.99, 8.51, 47.93, 10.44], "art": "led", "unten": false }, { "ref": "D27074", "titel": "LED-Matrix: LED 74", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [48.09, 8.51, 50.03, 10.44], "art": "led", "unten": false }, { "ref": "D27075", "titel": "LED-Matrix: LED 75", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [50.19, 8.51, 52.13, 10.44], "art": "led", "unten": false }, { "ref": "D27076", "titel": "LED-Matrix: LED 76", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [52.29, 8.51, 54.23, 10.44], "art": "led", "unten": false }, { "ref": "D27077", "titel": "LED-Matrix: LED 77", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [54.39, 8.51, 56.33, 10.44], "art": "led", "unten": false }, { "ref": "D27078", "titel": "LED-Matrix: LED 78", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [56.49, 8.51, 58.43, 10.44], "art": "led", "unten": false }, { "ref": "D27079", "titel": "LED-Matrix: LED 79", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [31.29, 6.51, 33.23, 8.44], "art": "led", "unten": false }, { "ref": "D27080", "titel": "LED-Matrix: LED 80", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [33.39, 6.51, 35.33, 8.44], "art": "led", "unten": false }, { "ref": "D27081", "titel": "LED-Matrix: LED 81", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [35.49, 6.51, 37.43, 8.44], "art": "led", "unten": false }, { "ref": "D27082", "titel": "LED-Matrix: LED 82", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [37.59, 6.51, 39.53, 8.44], "art": "led", "unten": false }, { "ref": "D27083", "titel": "LED-Matrix: LED 83", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [39.69, 6.51, 41.63, 8.44], "art": "led", "unten": false }, { "ref": "D27084", "titel": "LED-Matrix: LED 84", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [41.79, 6.51, 43.73, 8.44], "art": "led", "unten": false }, { "ref": "D27085", "titel": "LED-Matrix: LED 85", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [43.89, 6.51, 45.83, 8.44], "art": "led", "unten": false }, { "ref": "D27086", "titel": "LED-Matrix: LED 86", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [45.99, 6.51, 47.93, 8.44], "art": "led", "unten": false }, { "ref": "D27087", "titel": "LED-Matrix: LED 87", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [48.09, 6.51, 50.03, 8.44], "art": "led", "unten": false }, { "ref": "D27088", "titel": "LED-Matrix: LED 88", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [50.19, 6.51, 52.13, 8.44], "art": "led", "unten": false }, { "ref": "D27089", "titel": "LED-Matrix: LED 89", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [52.29, 6.51, 54.23, 8.44], "art": "led", "unten": false }, { "ref": "D27090", "titel": "LED-Matrix: LED 90", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [54.39, 6.51, 56.33, 8.44], "art": "led", "unten": false }, { "ref": "D27091", "titel": "LED-Matrix: LED 91", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [56.27, 6.4, 58.21, 8.34], "art": "led", "unten": false }, { "ref": "D27092", "titel": "LED-Matrix: LED 92", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [31.29, 4.51, 33.23, 6.44], "art": "led", "unten": false }, { "ref": "D27093", "titel": "LED-Matrix: LED 93", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [33.39, 4.51, 35.33, 6.44], "art": "led", "unten": false }, { "ref": "D27094", "titel": "LED-Matrix: LED 94", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [35.49, 4.51, 37.43, 6.44], "art": "led", "unten": false }, { "ref": "D27095", "titel": "LED-Matrix: LED 95", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [37.59, 4.51, 39.53, 6.44], "art": "led", "unten": false }, { "ref": "D27096", "titel": "LED-Matrix: LED 96", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [39.69, 4.51, 41.63, 6.44], "art": "led", "unten": false }, { "ref": "D27097", "titel": "LED-Matrix: LED 97", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [41.79, 4.51, 43.73, 6.44], "art": "led", "unten": false }, { "ref": "D27098", "titel": "LED-Matrix: LED 98", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [43.89, 4.51, 45.83, 6.44], "art": "led", "unten": false }, { "ref": "D27099", "titel": "LED-Matrix: LED 99", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [45.99, 4.51, 47.93, 6.44], "art": "led", "unten": false }, { "ref": "D27100", "titel": "LED-Matrix: LED 100", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [48.09, 4.51, 50.03, 6.44], "art": "led", "unten": false }, { "ref": "D27101", "titel": "LED-Matrix: LED 101", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [50.19, 4.51, 52.13, 6.44], "art": "led", "unten": false }, { "ref": "D27102", "titel": "LED-Matrix: LED 102", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [52.29, 4.51, 54.23, 6.44], "art": "led", "unten": false }, { "ref": "D27103", "titel": "LED-Matrix: LED 103", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [54.39, 4.51, 56.33, 6.44], "art": "led", "unten": false }, { "ref": "D27104", "titel": "LED-Matrix: LED 104", "text": "Eine von 104 LEDs der 8 × 13-Matrix. Der Mikrocontroller steuert sie per Charlieplexing – mit wenigen Pins sehr viele LEDs.", "bb": [56.49, 4.51, 58.43, 6.44], "art": "led", "unten": false }, { "ref": "D27201", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [0.97, 31.45, 3.37, 32.25], "art": "led", "unten": false }, { "ref": "D27301", "titel": "RGB-LED", "text": "Dreifarbige Status-LED (rot, grün, blau). Zwei gehören zum Linux-Prozessor, zwei zum Mikrocontroller.", "bb": [64.37, 43.42, 65.67, 44.72], "art": "led", "unten": false }, { "ref": "D27302", "titel": "RGB-LED", "text": "Dreifarbige Status-LED (rot, grün, blau). Zwei gehören zum Linux-Prozessor, zwei zum Mikrocontroller.", "bb": [64.37, 41.51, 65.67, 42.81], "art": "led", "unten": false }, { "ref": "D27401", "titel": "RGB-LED", "text": "Dreifarbige Status-LED (rot, grün, blau). Zwei gehören zum Linux-Prozessor, zwei zum Mikrocontroller.", "bb": [64.37, 45.32, 65.67, 46.62], "art": "led", "unten": false }, { "ref": "D27402", "titel": "RGB-LED", "text": "Dreifarbige Status-LED (rot, grün, blau). Zwei gehören zum Linux-Prozessor, zwei zum Mikrocontroller.", "bb": [64.37, 47.23, 65.67, 48.53], "art": "led", "unten": false }, { "ref": "D2801", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [16.37, 5.3, 18.07, 11.4], "art": "diode", "unten": true }, { "ref": "D2802", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [17.9, 1.51, 24, 3.21], "art": "diode", "unten": true }, { "ref": "D2803", "titel": "Schutzdiode", "text": "Diode zum Schutz vor Überspannung, elektrostatischer Entladung (ESD) oder Verpolung.", "bb": [19.51, 5.3, 21.21, 11.4], "art": "diode", "unten": true }, { "ref": "DRAM1", "titel": "Arbeitsspeicher LPDDR4", "text": "2 GB bzw. 4 GB RAM für den Linux-Prozessor.", "bb": [27.31, 37.3, 41.29, 46.43], "art": "chip", "unten": false }, { "ref": "EMMC1", "titel": "eMMC-Flashspeicher", "text": "16 GB bzw. 32 GB Speicher für Linux, Programme und Daten – wie eine kleine eingebaute SSD.", "bb": [43.65, 22.6, 50.4, 29.35], "art": "chip", "unten": true }, { "ref": "F501", "titel": "Sicherung", "text": "Schützt vor zu hohem Strom.", "bb": [49.06, 43.68, 50.58, 44.24], "art": "sicherung", "unten": false }, { "ref": "JANALOG1", "titel": "Buchsenleiste Analog/Versorgung", "text": "BOOT, IOREF, RESET, 3,3 V, 5 V, GND, VIN, A0 … A5.", "bb": [27.04, 1.64, 64.4, 3.44], "art": "buchse", "unten": false, "pads": [[45.72, 2.54, 1.8, 1.8], [38.1, 2.54, 1.8, 1.8], [30.48, 2.54, 1.8, 1.8], [35.56, 2.54, 1.8, 1.8], [60.96, 2.54, 1.8, 1.8], [58.42, 2.54, 1.8, 1.8], [55.88, 2.54, 1.8, 1.8], [53.34, 2.54, 1.8, 1.8], [27.94, 2.54, 1.8, 1.8], [50.8, 2.54, 1.8, 1.8], [63.5, 2.54, 1.8, 1.8], [33.02, 2.54, 1.8, 1.8], [40.64, 2.54, 1.8, 1.8], [43.18, 2.54, 1.8, 1.8]] }, { "ref": "JBTN1", "titel": "Power-Taster", "text": "Ein- und Ausschalten des Linux-Prozessors.", "bb": [1.04, 46.5, 10.64, 52.3], "art": "taster", "unten": false }, { "ref": "JCTL1", "titel": "Stecker JCTL (1,8 V)", "text": "Steuer- und Debug-Pins des Linux-Prozessors: serielle Konsole, USB-Boot, Lautstärke, Reset. Achtung: nur 1,8 V!", "bb": [12.92, 40.71, 24.08, 48.19], "art": "stift", "unten": false, "pads": [[15.96, 42.27, 1, 3.11], [13.42, 42.27, 1, 3.11], [13.42, 46.63, 1, 3.11], [18.5, 42.27, 1, 3.11], [21.04, 42.27, 1, 3.11], [23.58, 42.27, 1, 3.11], [21.04, 46.63, 1, 3.11], [18.5, 46.63, 1, 3.11], [15.96, 46.63, 1, 3.11], [23.58, 46.63, 1, 3.11]] }, { "ref": "JDIGITAL1", "titel": "Buchsenleiste Digital", "text": "D0 … D13, GND, AREF, SDA, SCL – 3,3-V-Logik, 5-V-tolerant.", "bb": [17.9, 49.9, 64.4, 51.7], "art": "buchse", "unten": false, "pads": [[23.88, 50.8, 1.8, 1.8], [41.66, 50.8, 1.8, 1.8], [45.72, 50.8, 1.8, 1.8], [39.12, 50.8, 1.8, 1.8], [48.26, 50.8, 1.8, 1.8], [55.88, 50.8, 1.8, 1.8], [53.34, 50.8, 1.8, 1.8], [50.8, 50.8, 1.8, 1.8], [58.42, 50.8, 1.8, 1.8], [31.5, 50.8, 1.8, 1.8], [28.96, 50.8, 1.8, 1.8], [36.58, 50.8, 1.8, 1.8], [21.34, 50.8, 1.8, 1.8], [18.8, 50.8, 1.8, 1.8], [34.04, 50.8, 1.8, 1.8], [60.96, 50.8, 1.8, 1.8], [63.5, 50.8, 1.8, 1.8], [26.42, 50.8, 1.8, 1.8]] }, { "ref": "JMEDIA", "titel": "Steckverbinder", "text": "Anschluss für Kabel oder Erweiterungen.", "bb": [8.88, 7.93, 14.48, 45.41], "art": "stecker", "unten": true }, { "ref": "JMISC1", "titel": "Stecker JMISC (Unterseite)", "text": "Weitere Pins von MCU und MPU, Audio und Stromversorgung.", "bb": [55.75, 7.93, 61.35, 45.41], "art": "stecker", "unten": true }, { "ref": "JSPI1", "titel": "SPI-Stecker JSPI", "text": "SPI-Anschluss in ICSP-Form, wie beim Uno.", "bb": [62.69, 24.43, 67.19, 31.47], "art": "stift", "unten": false, "pads": [[66.21, 30.49, 1.96, 1.96], [63.67, 25.41, 1.96, 1.96], [63.67, 27.95, 1.96, 1.96], [66.21, 27.95, 1.96, 1.96], [63.67, 30.49, 1.96, 1.96], [66.21, 25.41, 1.96, 1.96]] }, { "ref": "JUSB1", "titel": "USB-C-Buchse", "text": "Strom, Daten und Bildausgabe. Mit einem USB-C-Hub wird der UNO Q zum kleinen PC.", "bb": [0.82, 32.93, 7.82, 42.77], "art": "usbc", "unten": false }, { "ref": "L1001", "titel": "Spule", "text": "Spule (Induktivität): speichert Energie im Magnetfeld – z. B. im Schaltregler oder als Filter für eine Versorgung.", "bb": [46, 39.03, 48.59, 40.73], "art": "spule", "unten": false }, { "ref": "L1002", "titel": "Spule", "text": "Spule (Induktivität): speichert Energie im Magnetfeld – z. B. im Schaltregler oder als Filter für eine Versorgung.", "bb": [46.02, 35.73, 48.62, 37.43], "art": "spule", "unten": false }, { "ref": "L1003", "titel": "Spule", "text": "Spule (Induktivität): speichert Energie im Magnetfeld – z. B. im Schaltregler oder als Filter für eine Versorgung.", "bb": [46.9, 31.09, 48.6, 33.68], "art": "spule", "unten": false }, { "ref": "L1004", "titel": "Spule", "text": "Spule (Induktivität): speichert Energie im Magnetfeld – z. B. im Schaltregler oder als Filter für eine Versorgung.", "bb": [50.2, 30.37, 51.9, 32.97], "art": "spule", "unten": false }, { "ref": "L2801", "titel": "Spule", "text": "Spule (Induktivität): speichert Energie im Magnetfeld – z. B. im Schaltregler oder als Filter für eine Versorgung.", "bb": [22.25, 9.01, 24.55, 12.11], "art": "spule", "unten": true }, { "ref": "L2802", "titel": "Spule", "text": "Spule (Induktivität): speichert Energie im Magnetfeld – z. B. im Schaltregler oder als Filter für eine Versorgung.", "bb": [30.04, 7.95, 32.34, 11.05], "art": "spule", "unten": true }, { "ref": "L2803", "titel": "Spule", "text": "Spule (Induktivität): speichert Energie im Magnetfeld – z. B. im Schaltregler oder als Filter für eine Versorgung.", "bb": [23.8, 11.01, 29.5, 17.31], "art": "spule", "unten": false }, { "ref": "L601", "titel": "Spule", "text": "Spule (Induktivität): speichert Energie im Magnetfeld – z. B. im Schaltregler oder als Filter für eine Versorgung.", "bb": [55.47, 42.55, 57.77, 45.65], "art": "spule", "unten": false }, { "ref": "MCU1", "titel": "Mikrocontroller STM32U585", "text": "ARM Cortex-M33 mit 160 MHz, 2 MB Flash, 786 KB RAM. Er steuert die Arduino-Pins in Echtzeit (Zephyr-Betriebssystem). Er sitzt auf der Unterseite.", "bb": [40.84, 8.77, 47.09, 15.02], "art": "chip", "unten": true }, { "ref": "PMIC1", "titel": "Power-Management-IC PM4125", "text": "Erzeugt die vielen Versorgungsspannungen für Prozessor und Speicher und enthält den Audio-Codec.", "bb": [49.64, 34.04, 55.27, 41.65], "art": "chip", "unten": false }, { "ref": "Q2707", "titel": "Transistor (LED-Treiber, Unterseite)", "text": "Schaltet die Farben einer RGB-LED.", "bb": [35.83, 42.65, 37.53, 45.35], "art": "transistor", "unten": true }, { "ref": "Q2708", "titel": "Transistor (LED-Treiber, Unterseite)", "text": "Schaltet die Farben einer RGB-LED.", "bb": [33.83, 37.75, 35.53, 40.45], "art": "transistor", "unten": true }, { "ref": "Q2709", "titel": "Transistor (LED-Treiber, Unterseite)", "text": "Schaltet die Farben einer RGB-LED.", "bb": [37.83, 39.55, 39.53, 42.25], "art": "transistor", "unten": true }, { "ref": "Q2801", "titel": "MOSFET (Stromversorgung)", "text": "Elektronischer Schalter in der Stromversorgung: trennt oder verbindet die USB-Spannung.", "bb": [18.14, 13, 21.34, 15.5], "art": "transistor", "unten": true }, { "ref": "Q2802", "titel": "Transistor", "text": "Transistor als elektronischer Schalter.", "bb": [21.05, 15.66, 23.75, 17.36], "art": "transistor", "unten": true }, { "ref": "QWIIC1", "titel": "Qwiic-Stecker", "text": "I²C (I2C4) mit 3,3 V für Qwiic-/STEMMA-QT-Sensoren.", "bb": [62.71, 10.95, 68.26, 17.75], "art": "transistor", "unten": false }, { "ref": "R1101", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht N20519216 auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [32.03, 15.66, 32.33, 16.48], "art": "widerstand", "unten": true }, { "ref": "R1102", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht N20518421 auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [36.11, 19.37, 36.41, 20.19], "art": "widerstand", "unten": true }, { "ref": "R1201", "titel": "Widerstand", "text": "Widerstand zwischen SM_RESIN_N und SM_RESIN_N_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [43.01, 22.85, 43.83, 23.15], "art": "widerstand", "unten": false }, { "ref": "R1202", "titel": "Widerstand", "text": "Serienwiderstand in einer USB-Datenleitung: dämpft Reflexionen und schützt den USB-Chip.", "bb": [41.76, 31.69, 42.57, 31.99], "art": "widerstand", "unten": false }, { "ref": "R1203", "titel": "Widerstand", "text": "Serienwiderstand in einer USB-Datenleitung: dämpft Reflexionen und schützt den USB-Chip.", "bb": [41.76, 31.18, 42.57, 31.48], "art": "widerstand", "unten": false }, { "ref": "R1204", "titel": "Widerstand", "text": "Widerstand zwischen RTC_SLEEP_CLK und SLEEP_CLK – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [19.25, 5.95, 19.55, 6.77], "art": "widerstand", "unten": false }, { "ref": "R1205", "titel": "Widerstand", "text": "Widerstand zwischen SPMI_CLK und SPMI_CLK_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [44.65, 21.84, 45.47, 22.14], "art": "widerstand", "unten": false }, { "ref": "R1206", "titel": "Widerstand", "text": "Widerstand zwischen SPMI_DATA und SPMI_DATA_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [47.08, 22.32, 47.9, 22.62], "art": "widerstand", "unten": false }, { "ref": "R1207", "titel": "Widerstand", "text": "Widerstand zwischen SDC1_CLK und SDC1_CLK_TR – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [41.88, 35.19, 42.18, 36.01], "art": "widerstand", "unten": false }, { "ref": "R1208", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält TP_JTAG_TRST_N auf LOW, solange nichts anderes treibt.", "bb": [41.58, 26.25, 41.88, 27.07], "art": "widerstand", "unten": false }, { "ref": "R1301", "titel": "Widerstand", "text": "Widerstand zwischen SWR_TX_CLK und SWR_TX_CLK_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [43.01, 23.36, 43.83, 23.66], "art": "widerstand", "unten": false }, { "ref": "R1302", "titel": "Widerstand", "text": "Widerstand zwischen SWR_TX_DATA0 und SWR_TX_DATA0_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [41.86, 23.7, 42.68, 24], "art": "widerstand", "unten": false }, { "ref": "R1303", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht BOOT_CONFIG0 auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [31.16, 21.41, 31.46, 22.23], "art": "widerstand", "unten": false }, { "ref": "R1304", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält BOOT_CONFIG0 auf LOW, solange nichts anderes treibt.", "bb": [31.16, 22.43, 31.46, 23.25], "art": "widerstand", "unten": false }, { "ref": "R1305", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht BOOT_CONFIG1 auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [30.02, 21.41, 30.32, 22.23], "art": "widerstand", "unten": false }, { "ref": "R1306", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält BOOT_CONFIG1 auf LOW, solange nichts anderes treibt.", "bb": [30.02, 22.43, 30.32, 23.25], "art": "widerstand", "unten": false }, { "ref": "R1307", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht BOOT_CONFIG2 auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [30.59, 21.41, 30.89, 22.23], "art": "widerstand", "unten": false }, { "ref": "R1308", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält BOOT_CONFIG2 auf LOW, solange nichts anderes treibt.", "bb": [30.59, 22.43, 30.89, 23.25], "art": "widerstand", "unten": false }, { "ref": "R1309", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht BOOT_CONFIG3 auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [29.48, 21.41, 29.78, 22.23], "art": "widerstand", "unten": false }, { "ref": "R1310", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält BOOT_CONFIG3 auf LOW, solange nichts anderes treibt.", "bb": [29.48, 22.43, 29.78, 23.25], "art": "widerstand", "unten": false }, { "ref": "R1311", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht m0045 auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [49.45, 27.59, 50.27, 27.89], "art": "widerstand", "unten": false }, { "ref": "R1312", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält m0045 auf LOW, solange nichts anderes treibt.", "bb": [48.85, 27.87, 49.15, 28.69], "art": "widerstand", "unten": false }, { "ref": "R1313", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht m0039 auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [52.33, 22.05, 52.63, 22.87], "art": "widerstand", "unten": false }, { "ref": "R1314", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält m0039 auf LOW, solange nichts anderes treibt.", "bb": [51.77, 22.05, 52.07, 22.87], "art": "widerstand", "unten": false }, { "ref": "R1315", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht SOC_BID0 auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [28.97, 21.41, 29.27, 22.23], "art": "widerstand", "unten": false }, { "ref": "R1316", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält SOC_BID0 auf LOW, solange nichts anderes treibt.", "bb": [28.97, 22.43, 29.27, 23.25], "art": "widerstand", "unten": false }, { "ref": "R1317", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht SOC_BID1 auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [28.41, 21.41, 28.71, 22.23], "art": "widerstand", "unten": false }, { "ref": "R1318", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält SOC_BID1 auf LOW, solange nichts anderes treibt.", "bb": [28.41, 22.43, 28.71, 23.25], "art": "widerstand", "unten": false }, { "ref": "R1319", "titel": "Widerstand", "text": "Serienwiderstand in einer USB-Datenleitung: dämpft Reflexionen und schützt den USB-Chip.", "bb": [52.27, 25, 53.09, 25.3], "art": "widerstand", "unten": false }, { "ref": "R1320", "titel": "Widerstand", "text": "Serienwiderstand in einer USB-Datenleitung: dämpft Reflexionen und schützt den USB-Chip.", "bb": [52.27, 24.43, 53.09, 24.73], "art": "widerstand", "unten": false }, { "ref": "R1321", "titel": "Widerstand", "text": "Widerstand zwischen VOLUME_DOWN_N und VOLUME_DOWN_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [25.13, 38.16, 25.95, 38.46], "art": "widerstand", "unten": false }, { "ref": "R1401", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht EBI0_CAL auf VREG_L3A_0P6V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [33.05, 34.24, 33.86, 34.54], "art": "widerstand", "unten": true }, { "ref": "R1501", "titel": "Widerstand", "text": "Widerstand zwischen m0029 und m0089 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [18.05, 38.58, 18.36, 39.4], "art": "widerstand", "unten": false }, { "ref": "R1502", "titel": "Widerstand", "text": "Widerstand zwischen m0028 und m0084 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [17.52, 38.58, 17.83, 39.4], "art": "widerstand", "unten": false }, { "ref": "R1503", "titel": "Widerstand", "text": "Widerstand zwischen MIPI_DSI0_L0_M und m0027 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [16.74, 38.56, 17.04, 39.37], "art": "widerstand", "unten": false }, { "ref": "R1504", "titel": "Widerstand", "text": "Widerstand zwischen MIPI_DSI0_L0_P und m0026 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [16.21, 38.56, 16.51, 39.37], "art": "widerstand", "unten": false }, { "ref": "R1505", "titel": "Widerstand", "text": "Widerstand zwischen MIPI_DSI0_L1_M und m0025 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [18.75, 36.75, 19.56, 37.06], "art": "widerstand", "unten": false }, { "ref": "R1506", "titel": "Widerstand", "text": "Widerstand zwischen MIPI_DSI0_L1_P und m0024 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [18.75, 37.29, 19.56, 37.59], "art": "widerstand", "unten": false }, { "ref": "R1507", "titel": "Widerstand", "text": "Widerstand zwischen MIPI_DSI0_L2_M und m0023 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [15.49, 38.56, 15.8, 39.37], "art": "widerstand", "unten": false }, { "ref": "R1508", "titel": "Widerstand", "text": "Widerstand zwischen MIPI_DSI0_L2_P und m0022 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [14.99, 38.56, 15.29, 39.37], "art": "widerstand", "unten": false }, { "ref": "R1509", "titel": "Widerstand", "text": "Widerstand zwischen MIPI_DSI0_L3_M und m0034 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [18.75, 35.56, 19.56, 35.86], "art": "widerstand", "unten": false }, { "ref": "R1510", "titel": "Widerstand", "text": "Widerstand zwischen MIPI_DSI0_L3_P und m0021 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [18.75, 36.07, 19.56, 36.37], "art": "widerstand", "unten": false }, { "ref": "R1522", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält DSI0_REXT_PLL auf LOW, solange nichts anderes treibt.", "bb": [41.76, 30.64, 42.57, 30.94], "art": "widerstand", "unten": false }, { "ref": "R1601", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält QREFS_CXO_REXT auf LOW, solange nichts anderes treibt.", "bb": [41.76, 29.26, 42.57, 29.57], "art": "widerstand", "unten": false }, { "ref": "R1602", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält WLAN0_DAC_RSET auf LOW, solange nichts anderes treibt.", "bb": [27.21, 34.96, 27.51, 35.78], "art": "widerstand", "unten": false }, { "ref": "R2113", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält SDC1_RCLK auf LOW, solange nichts anderes treibt.", "bb": [43.67, 33.95, 44.49, 34.25], "art": "widerstand", "unten": true }, { "ref": "R2114", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht SDC1_CMD auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [42.62, 33.95, 43.44, 34.25], "art": "widerstand", "unten": true }, { "ref": "R2201", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht DRAM_ZQ0 auf VREG_L3A_0P6V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [27.32, 40.49, 27.62, 41.31], "art": "widerstand", "unten": true }, { "ref": "R2202", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht DRAM_ZQ1 auf VREG_L3A_0P6V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [26.48, 42.4, 26.78, 43.22], "art": "widerstand", "unten": true }, { "ref": "R2501", "titel": "Widerstand", "text": "Widerstand zwischen m0054 und m0058 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [43.09, 6.47, 43.9, 6.78], "art": "widerstand", "unten": true }, { "ref": "R2502", "titel": "Widerstand", "text": "Widerstand zwischen m0055 und m0059 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [40.81, 6.88, 41.63, 7.18], "art": "widerstand", "unten": true }, { "ref": "R2503", "titel": "Widerstand", "text": "Widerstand zwischen m0056 und m0060 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [44.13, 6.42, 44.43, 7.24], "art": "widerstand", "unten": true }, { "ref": "R2504", "titel": "Widerstand", "text": "Widerstand zwischen m0057 und m0061 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [41.91, 6.88, 42.72, 7.18], "art": "widerstand", "unten": true }, { "ref": "R2505", "titel": "Widerstand", "text": "Widerstand zwischen MCU_SPI3_CLK und MCU_SPI3_CLK_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [43.76, 15.98, 44.07, 16.79], "art": "widerstand", "unten": true }, { "ref": "R2506", "titel": "Widerstand", "text": "Widerstand zwischen MCU_SPI3_MISO und m0065 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [43.51, 17.37, 43.82, 18.19], "art": "widerstand", "unten": true }, { "ref": "R2507", "titel": "Widerstand", "text": "Widerstand zwischen m0033 und m0044 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [45.52, 16.18, 45.82, 16.99], "art": "widerstand", "unten": true }, { "ref": "R2508", "titel": "Widerstand", "text": "Widerstand zwischen MCU_SPI3_CS_N und m0064 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [48.12, 7.06, 48.42, 7.88], "art": "widerstand", "unten": true }, { "ref": "R2509", "titel": "Widerstand", "text": "Hochohmiger Widerstand parallel zum Quarz: hilft dem Oszillator beim Anschwingen.", "bb": [48.11, 10.44, 48.92, 10.74], "art": "widerstand", "unten": true }, { "ref": "R2511", "titel": "Widerstand", "text": "Hochohmiger Widerstand parallel zum Quarz: hilft dem Oszillator beim Anschwingen.", "bb": [48.11, 9.91, 48.92, 10.21], "art": "widerstand", "unten": true }, { "ref": "R2512", "titel": "Widerstand", "text": "Hochohmiger Widerstand parallel zum Quarz: hilft dem Oszillator beim Anschwingen.", "bb": [49.89, 13.39, 50.19, 14.2], "art": "widerstand", "unten": true }, { "ref": "R2513", "titel": "Widerstand", "text": "Hochohmiger Widerstand parallel zum Quarz: hilft dem Oszillator beim Anschwingen.", "bb": [48.26, 13.33, 49.07, 13.64], "art": "widerstand", "unten": true }, { "ref": "R2514", "titel": "Widerstand", "text": "Hochohmiger Widerstand parallel zum Quarz: hilft dem Oszillator beim Anschwingen.", "bb": [48.26, 13.92, 49.07, 14.22], "art": "widerstand", "unten": true }, { "ref": "R2515", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält MCU_VREF_EN auf LOW, solange nichts anderes treibt.", "bb": [23, 46.15, 23.82, 46.45], "art": "widerstand", "unten": true }, { "ref": "R2516", "titel": "Widerstand", "text": "Widerstand zwischen MCU_SPI3_RDY und MCU_SPI3_RDY_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [41.59, 6.37, 42.41, 6.67], "art": "widerstand", "unten": true }, { "ref": "R2517", "titel": "Widerstand", "text": "Widerstand zwischen m0000 und m0045 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [38.07, 7.16, 38.37, 7.97], "art": "widerstand", "unten": true }, { "ref": "R2605", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht CCI_I2C_SDA0 auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [15.59, 14.61, 16.41, 14.91], "art": "widerstand", "unten": true }, { "ref": "R2606", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht CCI_I2C_SCL0 auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [15.37, 15.55, 16.19, 15.85], "art": "widerstand", "unten": true }, { "ref": "R2607", "titel": "Widerstand", "text": "Widerstand zwischen CCI_I2C_SCL0 und m0078 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [15.03, 14.39, 15.33, 15.21], "art": "widerstand", "unten": true }, { "ref": "R2608", "titel": "Widerstand", "text": "Widerstand zwischen CCI_I2C_SDA0 und m0073 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [15.59, 13.58, 15.89, 14.4], "art": "widerstand", "unten": true }, { "ref": "R2609", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht CCI_I2C_SDA1 auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [5.69, 30.11, 5.99, 30.92], "art": "widerstand", "unten": true }, { "ref": "R2610", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht CCI_I2C_SCL1 auf VREG_L15A_1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [6.43, 29.53, 7.24, 29.83], "art": "widerstand", "unten": true }, { "ref": "R2611", "titel": "Widerstand", "text": "Widerstand zwischen CCI_I2C_SCL1 und m0072 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [6.43, 30.05, 6.74, 30.86], "art": "widerstand", "unten": true }, { "ref": "R2612", "titel": "Widerstand", "text": "Widerstand zwischen CCI_I2C_SDA1 und m0076 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [5.92, 31.17, 6.74, 31.47], "art": "widerstand", "unten": true }, { "ref": "R2613", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht m0012 auf PWR_3P3V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [61.34, 14.19, 62.16, 14.49], "art": "widerstand", "unten": false }, { "ref": "R2614", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht m0013 auf PWR_3P3V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [61.36, 15.86, 62.18, 16.16], "art": "widerstand", "unten": false }, { "ref": "R2615", "titel": "Widerstand", "text": "Widerstand zwischen m0007 und m0013 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [61.35, 15.32, 62.17, 15.62], "art": "widerstand", "unten": false }, { "ref": "R2616", "titel": "Widerstand", "text": "Widerstand zwischen m0006 und m0012 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [61.34, 14.71, 62.15, 15.01], "art": "widerstand", "unten": false }, { "ref": "R2617", "titel": "Widerstand", "text": "Widerstand zwischen m0035 und m0094 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [64.2, 21.02, 64.51, 21.83], "art": "widerstand", "unten": false }, { "ref": "R2618", "titel": "Widerstand", "text": "Widerstand zwischen m0031 und m0096 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [64.81, 21, 65.12, 21.81], "art": "widerstand", "unten": false }, { "ref": "R2619", "titel": "Widerstand", "text": "Widerstand zwischen m0030 und m0095 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [65.45, 20.97, 65.75, 21.78], "art": "widerstand", "unten": false }, { "ref": "R2621", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält MCU_BOOT0 auf LOW, solange nichts anderes treibt.", "bb": [24.58, 6.08, 25.4, 6.38], "art": "widerstand", "unten": true }, { "ref": "R2622", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht MCU_NRST auf PWR_3P3V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [32.24, 6.49, 32.54, 7.31], "art": "widerstand", "unten": true }, { "ref": "R2623", "titel": "Widerstand", "text": "Widerstand zwischen MCU_USART1_TX und m0075 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [45.95, 17.17, 46.25, 17.98], "art": "widerstand", "unten": true }, { "ref": "R2624", "titel": "Widerstand", "text": "Widerstand zwischen MCU_USART1_RX und m0087 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [48.69, 6.86, 49.5, 7.16], "art": "widerstand", "unten": true }, { "ref": "R2625", "titel": "Widerstand", "text": "Widerstand zwischen MCU_SPI2_NSS und m0048 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [48.67, 7.65, 49.48, 7.95], "art": "widerstand", "unten": true }, { "ref": "R2626", "titel": "Widerstand", "text": "Widerstand zwischen MCU_SPI2_MOSI und m0052 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [39.67, 6.71, 39.98, 7.52], "art": "widerstand", "unten": true }, { "ref": "R2631", "titel": "Widerstand", "text": "Widerstand zwischen LINEOUT_P und LINEOUT_P_CONN – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [53.54, 25.68, 54.36, 25.98], "art": "widerstand", "unten": true }, { "ref": "R2632", "titel": "Widerstand", "text": "Widerstand zwischen LINEOUT_M und LINEOUT_M_CONN – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [53.54, 24.87, 54.36, 25.17], "art": "widerstand", "unten": true }, { "ref": "R2633", "titel": "Widerstand", "text": "Widerstand zwischen HPH_REF und HPH_REF_CONN – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [54.15, 21.53, 54.97, 21.83], "art": "widerstand", "unten": true }, { "ref": "R2634", "titel": "Widerstand", "text": "Widerstand zwischen HPH_L und HPH_L_CONN – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [53.64, 23.11, 54.46, 23.42], "art": "widerstand", "unten": true }, { "ref": "R2635", "titel": "Widerstand", "text": "Widerstand zwischen HPH_R und HPH_R_CONN – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [53.64, 22.58, 54.46, 22.89], "art": "widerstand", "unten": true }, { "ref": "R2636", "titel": "Widerstand", "text": "Widerstand zwischen MIC2_INP und MIC2_INP_CONN – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [64.06, 21.92, 64.36, 22.74], "art": "widerstand", "unten": true }, { "ref": "R2637", "titel": "Widerstand", "text": "Widerstand zwischen MIC2_INN und MIC2_INN_CONN – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [64.06, 20.86, 64.36, 21.68], "art": "widerstand", "unten": true }, { "ref": "R2638", "titel": "Widerstand", "text": "Widerstand zwischen SOC_CAM_MCLK0 und m0098 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [5.03, 27.77, 5.33, 28.59], "art": "widerstand", "unten": true }, { "ref": "R2639", "titel": "Widerstand", "text": "Widerstand zwischen SOC_CAM_MCLK1 und m0062 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [5.54, 27.77, 5.84, 28.59], "art": "widerstand", "unten": true }, { "ref": "R2640", "titel": "Widerstand", "text": "Widerstand zwischen MCU_SPI2_MISO und m0046 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [38.94, 8.84, 39.75, 9.14], "art": "widerstand", "unten": true }, { "ref": "R2641", "titel": "Widerstand", "text": "Widerstand zwischen MCU_SPI2_CLK und m0047 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [38.94, 8.31, 39.75, 8.61], "art": "widerstand", "unten": true }, { "ref": "R2642", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht MCU_I2C2_SDA auf PWR_3P3V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [20.95, 45.31, 21.77, 45.62], "art": "widerstand", "unten": true }, { "ref": "R2643", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht MCU_I2C2_SCL auf PWR_3P3V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [22.02, 45.31, 22.83, 45.62], "art": "widerstand", "unten": true }, { "ref": "R2644", "titel": "Widerstand", "text": "Widerstand zwischen MCU_I2C2_SCL und m0050 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [22.02, 45.97, 22.33, 46.79], "art": "widerstand", "unten": true }, { "ref": "R2645", "titel": "Widerstand", "text": "Widerstand zwischen MCU_I2C2_SDA und m0049 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [21.46, 45.97, 21.77, 46.79], "art": "widerstand", "unten": true }, { "ref": "R2646", "titel": "Widerstand", "text": "Widerstand zwischen MIC2_BIAS und MIC2_BIAS_CONN – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [64.12, 19.78, 64.42, 20.6], "art": "widerstand", "unten": true }, { "ref": "R2660", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält MUX_SSRXN2 auf LOW, solange nichts anderes treibt.", "bb": [11.08, 33.3, 11.38, 34.12], "art": "widerstand", "unten": false }, { "ref": "R2661", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält MUX_SSRXP2 auf LOW, solange nichts anderes treibt.", "bb": [11.08, 32.2, 11.38, 33.02], "art": "widerstand", "unten": false }, { "ref": "R2664", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält MUX_SSRXP1 auf LOW, solange nichts anderes treibt.", "bb": [7.31, 43.3, 8.13, 43.6], "art": "widerstand", "unten": false }, { "ref": "R2665", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält MUX_SSRXN1 auf LOW, solange nichts anderes treibt.", "bb": [7.31, 44.1, 8.13, 44.4], "art": "widerstand", "unten": false }, { "ref": "R2666", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht m0014 auf PWR_3P3V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [54.89, 33.12, 55.19, 33.94], "art": "widerstand", "unten": true }, { "ref": "R2667", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht m0015 auf PWR_3P3V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [54.89, 35.16, 55.19, 35.98], "art": "widerstand", "unten": true }, { "ref": "R2668", "titel": "Widerstand", "text": "Widerstand zwischen m0009 und m0015 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [54.89, 36.19, 55.19, 37.01], "art": "widerstand", "unten": true }, { "ref": "R2669", "titel": "Widerstand", "text": "Widerstand zwischen m0008 und m0014 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [54.89, 34.14, 55.19, 34.96], "art": "widerstand", "unten": true }, { "ref": "R2670", "titel": "Widerstand", "text": "Widerstand zwischen EAR_P und EAR_P_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [49.75, 44.71, 50.05, 45.52], "art": "widerstand", "unten": false }, { "ref": "R2671", "titel": "Widerstand", "text": "Widerstand zwischen EAR_M und EAR_M_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [50.29, 44.73, 50.6, 45.54], "art": "widerstand", "unten": false }, { "ref": "R2701", "titel": "Widerstand", "text": "Widerstand zwischen LED_MATRIX_1 und LED_MATRIX_1_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [59.38, 21.57, 60.9, 22.13], "art": "widerstand", "unten": false }, { "ref": "R2702", "titel": "Widerstand", "text": "Widerstand zwischen LED_MATRIX_2 und LED_MATRIX_2_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [59.35, 20.61, 60.87, 21.17], "art": "widerstand", "unten": false }, { "ref": "R2703", "titel": "Widerstand", "text": "Widerstand zwischen LED_MATRIX_3 und LED_MATRIX_3_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [59.35, 19.67, 60.87, 20.23], "art": "widerstand", "unten": false }, { "ref": "R2704", "titel": "Widerstand", "text": "Widerstand zwischen LED_MATRIX_4 und LED_MATRIX_4_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [59.36, 16.93, 60.88, 17.49], "art": "widerstand", "unten": false }, { "ref": "R2705", "titel": "Widerstand", "text": "Widerstand zwischen LED_MATRIX_5 und LED_MATRIX_5_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [59.35, 17.8, 60.87, 18.36], "art": "widerstand", "unten": false }, { "ref": "R2706", "titel": "Widerstand", "text": "Widerstand zwischen LED_MATRIX_6 und LED_MATRIX_6_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [59.58, 7.59, 61.1, 8.15], "art": "widerstand", "unten": false }, { "ref": "R2707", "titel": "Widerstand", "text": "Widerstand zwischen LED_MATRIX_7 und LED_MATRIX_7_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [59.58, 11.06, 61.1, 11.62], "art": "widerstand", "unten": false }, { "ref": "R2708", "titel": "Widerstand", "text": "Widerstand zwischen LED_MATRIX_8 und LED_MATRIX_8_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [59.56, 10.2, 61.08, 10.76], "art": "widerstand", "unten": false }, { "ref": "R2709", "titel": "Widerstand", "text": "Widerstand zwischen LED_MATRIX_9 und LED_MATRIX_9_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [59.56, 9.27, 61.08, 9.83], "art": "widerstand", "unten": false }, { "ref": "R2710", "titel": "Widerstand", "text": "Widerstand zwischen LED_MATRIX_10 und m0063 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [59.57, 8.41, 61.09, 8.97], "art": "widerstand", "unten": false }, { "ref": "R2711", "titel": "Widerstand", "text": "Widerstand zwischen LED_MATRIX_0 und LED_MATRIX_0_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [59.35, 18.75, 60.87, 19.31], "art": "widerstand", "unten": false }, { "ref": "R2712", "titel": "Widerstand", "text": "Widerstand zwischen SOC_LED1_RED und SOC_LED1_RED_B – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [35.37, 42.05, 36.19, 42.35], "art": "widerstand", "unten": true }, { "ref": "R2713", "titel": "Widerstand", "text": "Widerstand zwischen SOC_LED1_GRN und SOC_LED1_GRN_B – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [35.03, 44.99, 35.33, 45.81], "art": "widerstand", "unten": true }, { "ref": "R2714", "titel": "Widerstand", "text": "Widerstand zwischen SOC_LED1_BLU und SOC_LED1_BLU_B – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [33.97, 41.35, 34.79, 41.65], "art": "widerstand", "unten": true }, { "ref": "R2715", "titel": "Widerstand", "text": "Widerstand zwischen SOC_LED2_RED und SOC_LED2_RED_B – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [33.03, 39.69, 33.33, 40.51], "art": "widerstand", "unten": true }, { "ref": "R2716", "titel": "Widerstand", "text": "Widerstand zwischen SOC_LED2_GRN und SOC_LED2_GRN_B – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [36.57, 38.95, 37.39, 39.25], "art": "widerstand", "unten": true }, { "ref": "R2717", "titel": "Widerstand", "text": "Widerstand zwischen SOC_LED2_BLU und SOC_LED2_BLU_B – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [36.47, 41.45, 37.29, 41.75], "art": "widerstand", "unten": true }, { "ref": "R2723", "titel": "Widerstand", "text": "Widerstand zwischen SOC_LED1_RED_C und SOC_LED1_RED_D – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [62.48, 46.28, 64.01, 46.84], "art": "widerstand", "unten": true }, { "ref": "R2724", "titel": "Widerstand", "text": "Widerstand zwischen SOC_LED1_GRN_C und SOC_LED1_GRN_D – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [62.48, 45.36, 64.01, 45.92], "art": "widerstand", "unten": true }, { "ref": "R2725", "titel": "Widerstand", "text": "Widerstand zwischen SOC_LED1_BLU_C und SOC_LED1_BLU_D – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [62.48, 41.67, 64.01, 42.23], "art": "widerstand", "unten": true }, { "ref": "R2726", "titel": "Widerstand", "text": "Widerstand zwischen SOC_LED2_RED_C und SOC_LED2_RED_D – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [62.48, 42.59, 64.01, 43.15], "art": "widerstand", "unten": true }, { "ref": "R2727", "titel": "Widerstand", "text": "Widerstand zwischen SOC_LED2_GRN_C und SOC_LED2_GRN_D – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [62.48, 44.44, 64.01, 45], "art": "widerstand", "unten": true }, { "ref": "R2728", "titel": "Widerstand", "text": "Widerstand zwischen SOC_LED2_BLU_C und SOC_LED2_BLU_D – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [62.48, 43.52, 64.01, 44.08], "art": "widerstand", "unten": true }, { "ref": "R2729", "titel": "Widerstand", "text": "Widerstand zwischen MCU_LED1_RED und MCU_LED1_RED_D – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [62.06, 38.83, 63.58, 39.39], "art": "widerstand", "unten": true }, { "ref": "R2730", "titel": "Widerstand", "text": "Widerstand zwischen MCU_LED1_GRN und MCU_LED1_GRN_D – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [62.05, 37.03, 62.61, 38.55], "art": "widerstand", "unten": true }, { "ref": "R2731", "titel": "Widerstand", "text": "Widerstand zwischen MCU_LED1_BLU und MCU_LED1_BLU_D – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [61.86, 35.09, 62.42, 36.61], "art": "widerstand", "unten": true }, { "ref": "R2732", "titel": "Widerstand", "text": "Widerstand zwischen MCU_LED2_RED und MCU_LED2_RED_D – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [62.48, 40.75, 64.01, 41.31], "art": "widerstand", "unten": true }, { "ref": "R2733", "titel": "Widerstand", "text": "Widerstand zwischen MCU_LED2_GRN und MCU_LED2_GRN_D – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [61.98, 39.9, 63.5, 40.46], "art": "widerstand", "unten": true }, { "ref": "R2734", "titel": "Widerstand", "text": "Widerstand zwischen MCU_LED2_BLU und MCU_LED2_BLU_D – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [63.87, 38.94, 64.43, 40.46], "art": "widerstand", "unten": true }, { "ref": "R2735", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht LED_PWR auf PWR_3P3V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [2.81, 28.45, 3.37, 29.97], "art": "widerstand", "unten": false }, { "ref": "R2801", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht LDO1_EN auf 5V_SYS, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [28.39, 11.53, 28.69, 12.34], "art": "widerstand", "unten": true }, { "ref": "R2802", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht LDO1_FB auf PWR_3P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [28.42, 13.18, 29.23, 13.49], "art": "widerstand", "unten": true }, { "ref": "R2803", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält LDO1_FB auf LOW, solange nichts anderes treibt.", "bb": [28.42, 12.67, 29.24, 12.98], "art": "widerstand", "unten": true }, { "ref": "R2804", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht LDO2_EN auf PWR_3P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [36.28, 10.35, 36.58, 11.16], "art": "widerstand", "unten": true }, { "ref": "R2805", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht LDO2_FB auf PWR_3P3V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [36.99, 11.45, 37.81, 11.75], "art": "widerstand", "unten": true }, { "ref": "R2806", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält LDO2_FB auf LOW, solange nichts anderes treibt.", "bb": [36.36, 11.57, 36.66, 12.39], "art": "widerstand", "unten": true }, { "ref": "R2807", "titel": "Widerstand", "text": "SMD-Widerstand zur Beschaltung der Elektronik.", "bb": [25.08, 6.85, 29.08, 8.55], "art": "widerstand", "unten": true }, { "ref": "R2808", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht LDO1_PG auf PWR_3P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [26.11, 14.96, 26.42, 15.77], "art": "widerstand", "unten": true }, { "ref": "R2809", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht m0001 auf 5V_SYS, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [21.84, 13.82, 22.15, 14.63], "art": "widerstand", "unten": true }, { "ref": "R2810", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält LDO1_PG auf LOW, solange nichts anderes treibt.", "bb": [26.55, 17.04, 27.37, 17.34], "art": "widerstand", "unten": true }, { "ref": "R2811", "titel": "Widerstand", "text": "SMD-Widerstand zur Beschaltung der Elektronik.", "bb": [25.15, 5.57, 25.97, 5.87], "art": "widerstand", "unten": false }, { "ref": "R2812", "titel": "Widerstand", "text": "SMD-Widerstand zur Beschaltung der Elektronik.", "bb": [24.01, 5.57, 24.83, 5.87], "art": "widerstand", "unten": false }, { "ref": "R2813", "titel": "Widerstand", "text": "SMD-Widerstand zur Beschaltung der Elektronik.", "bb": [23.27, 8.79, 23.57, 9.61], "art": "widerstand", "unten": false }, { "ref": "R2814", "titel": "Widerstand", "text": "SMD-Widerstand zur Beschaltung der Elektronik.", "bb": [23.2, 6.51, 23.5, 7.33], "art": "widerstand", "unten": false }, { "ref": "R2815", "titel": "Widerstand", "text": "SMD-Widerstand zur Beschaltung der Elektronik.", "bb": [22.63, 5.43, 23.45, 5.73], "art": "widerstand", "unten": false }, { "ref": "R2816", "titel": "Widerstand", "text": "SMD-Widerstand zur Beschaltung der Elektronik.", "bb": [22.59, 6.52, 22.89, 7.34], "art": "widerstand", "unten": false }, { "ref": "R2817", "titel": "Widerstand", "text": "SMD-Widerstand zur Beschaltung der Elektronik.", "bb": [36.26, 7.78, 37.21, 10.03], "art": "widerstand", "unten": true }, { "ref": "R2901", "titel": "Widerstand", "text": "Widerstand zwischen SOC_BT_UART_RX und m0083 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [5.88, 23.32, 6.18, 24.14], "art": "widerstand", "unten": false }, { "ref": "R2902", "titel": "Widerstand", "text": "Widerstand zwischen QCA_SB_CLK und QCA_SB_CLK_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [7.49, 3.37, 7.79, 4.19], "art": "widerstand", "unten": false }, { "ref": "R2903", "titel": "Widerstand", "text": "Widerstand zwischen RTC_SLEEP_CLK und m0085 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [18.73, 5.44, 19.55, 5.74], "art": "widerstand", "unten": false }, { "ref": "R2904", "titel": "Widerstand", "text": "Widerstand zwischen m0017 und m0081 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [5.09, 3.97, 5.39, 4.78], "art": "widerstand", "unten": false }, { "ref": "R2905", "titel": "Widerstand", "text": "Widerstand zwischen WCN_RFCLK2 und WCN_RFCLK2_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [5.83, 3.98, 6.13, 4.79], "art": "widerstand", "unten": false }, { "ref": "R2906", "titel": "Widerstand", "text": "Widerstand zwischen m0016 und m0086 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [7.52, 4.5, 8.34, 4.8], "art": "widerstand", "unten": false }, { "ref": "R2908", "titel": "Widerstand", "text": "Widerstand zwischen SOC_BT_UART_TX und m0088 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [8.38, 23.04, 9.19, 23.34], "art": "widerstand", "unten": false }, { "ref": "R2909", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält FM_ANT auf LOW, solange nichts anderes treibt.", "bb": [6.66, 2.87, 6.96, 3.69], "art": "widerstand", "unten": false }, { "ref": "R3001", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält AUX_CTRL_1 auf LOW, solange nichts anderes treibt.", "bb": [18.57, 33.68, 19.38, 33.99], "art": "widerstand", "unten": false }, { "ref": "R3002", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält AUX_CTRL_2 auf LOW, solange nichts anderes treibt.", "bb": [18.57, 34.39, 18.87, 35.2], "art": "widerstand", "unten": false }, { "ref": "R3003", "titel": "Widerstand", "text": "Widerstand zwischen AUX_CTRL_1 und MUX_SBU1 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [9.91, 34.78, 10.72, 35.08], "art": "widerstand", "unten": false }, { "ref": "R3004", "titel": "Widerstand", "text": "Widerstand zwischen AUX_CTRL_2 und MUX_SBU2 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [10.42, 36.64, 11.23, 36.94], "art": "widerstand", "unten": false }, { "ref": "R3005", "titel": "Widerstand", "text": "Serienwiderstand in einer USB-Datenleitung: dämpft Reflexionen und schützt den USB-Chip.", "bb": [10.41, 37.41, 11.23, 37.72], "art": "widerstand", "unten": false }, { "ref": "R3006", "titel": "Widerstand", "text": "Serienwiderstand in einer USB-Datenleitung: dämpft Reflexionen und schützt den USB-Chip.", "bb": [9.24, 38.36, 9.55, 39.18], "art": "widerstand", "unten": false }, { "ref": "R3007", "titel": "Widerstand", "text": "Hochohmiger Widerstand parallel zum Quarz: hilft dem Oszillator beim Anschwingen.", "bb": [14.38, 32.92, 15.19, 33.22], "art": "widerstand", "unten": false }, { "ref": "R3009", "titel": "Widerstand", "text": "SMD-Widerstand zur Beschaltung der Elektronik.", "bb": [16.44, 38.77, 17.96, 39.33], "art": "widerstand", "unten": true }, { "ref": "R3010", "titel": "Widerstand", "text": "SMD-Widerstand zur Beschaltung der Elektronik.", "bb": [21.91, 32.88, 22.47, 34.4], "art": "widerstand", "unten": false }, { "ref": "R3011", "titel": "Widerstand", "text": "SMD-Widerstand zur Beschaltung der Elektronik.", "bb": [21.48, 35.99, 22.04, 37.51], "art": "widerstand", "unten": false }, { "ref": "R3012", "titel": "Widerstand", "text": "SMD-Widerstand zur Beschaltung der Elektronik.", "bb": [17.55, 36.11, 18.11, 37.63], "art": "widerstand", "unten": true }, { "ref": "R3013", "titel": "Widerstand", "text": "Serienwiderstand in einer USB-Datenleitung: dämpft Reflexionen und schützt den USB-Chip.", "bb": [17.14, 30.76, 17.7, 32.28], "art": "widerstand", "unten": false }, { "ref": "R3014", "titel": "Widerstand", "text": "Serienwiderstand in einer USB-Datenleitung: dämpft Reflexionen und schützt den USB-Chip.", "bb": [24.65, 34.26, 24.95, 35.08], "art": "widerstand", "unten": false }, { "ref": "R3015", "titel": "Widerstand", "text": "Serienwiderstand in einer USB-Datenleitung: dämpft Reflexionen und schützt den USB-Chip.", "bb": [24.65, 30.83, 24.95, 31.65], "art": "widerstand", "unten": false }, { "ref": "R3016", "titel": "Widerstand", "text": "Widerstand zwischen SOC_I2S_SCK und SOC_I2S_SCK_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [25.01, 36.98, 25.82, 37.29], "art": "widerstand", "unten": false }, { "ref": "R3017", "titel": "Widerstand", "text": "Widerstand zwischen SOC_I2S_WS und SOC_I2S_WS_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [25.13, 37.64, 25.95, 37.94], "art": "widerstand", "unten": false }, { "ref": "R3018", "titel": "Widerstand", "text": "Widerstand zwischen SOC_I2S_D0 und SOC_I2S_D0_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [24.83, 36.4, 25.64, 36.7], "art": "widerstand", "unten": false }, { "ref": "R3019", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht VCONN_IN auf VBUS_DIV8, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [17.75, 32.56, 18.06, 33.38], "art": "widerstand", "unten": false }, { "ref": "R3020", "titel": "Widerstand", "text": "SMD-Widerstand zur Beschaltung der Elektronik.", "bb": [17.22, 32.56, 17.53, 33.38], "art": "widerstand", "unten": false }, { "ref": "R3022", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht MUX_POWER_EN auf DVDD1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [16.28, 35.44, 16.59, 36.25], "art": "widerstand", "unten": true }, { "ref": "R3023", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht MUX_RESET_N auf DVDD1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [13.82, 38.56, 14.12, 39.37], "art": "widerstand", "unten": false }, { "ref": "R3024", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht MUX_LDO_EN auf AVDD1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [7.09, 25.55, 7.9, 25.86], "art": "widerstand", "unten": false }, { "ref": "R3025", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht MUX_ALERT auf DVDD1P8V, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [14.38, 38.56, 14.68, 39.37], "art": "widerstand", "unten": false }, { "ref": "R3026", "titel": "Widerstand", "text": "Serienwiderstand in einer USB-Datenleitung: dämpft Reflexionen und schützt den USB-Chip.", "bb": [24.66, 31.88, 24.96, 32.7], "art": "widerstand", "unten": false }, { "ref": "R3027", "titel": "Widerstand", "text": "Serienwiderstand in einer USB-Datenleitung: dämpft Reflexionen und schützt den USB-Chip.", "bb": [24.66, 33.08, 24.96, 33.9], "art": "widerstand", "unten": false }, { "ref": "R3028", "titel": "Widerstand", "text": "Widerstand zwischen MUX_DP_HPD und MUX_DP_HPD_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [26.7, 34.96, 27, 35.78], "art": "widerstand", "unten": false }, { "ref": "R501", "titel": "Widerstand", "text": "Widerstand zwischen SWR_RX_DATA1 und SWR_RX_DATA1_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [44.24, 43.5, 45.06, 43.8], "art": "widerstand", "unten": false }, { "ref": "R502", "titel": "Widerstand", "text": "Widerstand zwischen SWR_RX_CLK und SWR_RX_CLK_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [44.24, 42.99, 45.06, 43.29], "art": "widerstand", "unten": false }, { "ref": "R503", "titel": "Widerstand", "text": "Widerstand zwischen SWR_RX_DATA0 und SWR_RX_DATA0_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [44.23, 44.01, 45.05, 44.32], "art": "widerstand", "unten": false }, { "ref": "R601", "titel": "Widerstand", "text": "Serienwiderstand in einer USB-Datenleitung: dämpft Reflexionen und schützt den USB-Chip.", "bb": [56.33, 39.93, 56.63, 40.74], "art": "widerstand", "unten": false }, { "ref": "R603", "titel": "Widerstand", "text": "Pull-up-Widerstand: zieht m0051 auf VBAT, solange niemand die Leitung aktiv auf LOW zieht.", "bb": [52.03, 45.63, 52.33, 46.45], "art": "widerstand", "unten": false }, { "ref": "R604", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält PACK_VSNS_M auf LOW, solange nichts anderes treibt.", "bb": [51.52, 45.63, 51.82, 46.45], "art": "widerstand", "unten": false }, { "ref": "R605", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält BAT_ID auf LOW, solange nichts anderes treibt.", "bb": [58.44, 38.78, 59.25, 39.09], "art": "widerstand", "unten": false }, { "ref": "R606", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält BAT_THERM auf LOW, solange nichts anderes treibt.", "bb": [58.43, 38.27, 59.24, 38.57], "art": "widerstand", "unten": false }, { "ref": "R607", "titel": "Widerstand", "text": "Serienwiderstand in einer USB-Datenleitung: dämpft Reflexionen und schützt den USB-Chip.", "bb": [52.42, 43.66, 52.72, 44.47], "art": "widerstand", "unten": false }, { "ref": "R701", "titel": "Widerstand", "text": "Widerstand zwischen RFCLK2 und WCN_RFCLK2 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [55.38, 29.63, 55.68, 30.44], "art": "widerstand", "unten": false }, { "ref": "R702", "titel": "Widerstand", "text": "Widerstand zwischen LNBBCLK1 und SM_LNBBCLK1 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [54.86, 29.64, 55.17, 30.45], "art": "widerstand", "unten": false }, { "ref": "R703", "titel": "Widerstand", "text": "Widerstand zwischen LNBBCLK2 und LNBBCLK2_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [55.93, 29.63, 56.23, 30.44], "art": "widerstand", "unten": false }, { "ref": "R705", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält CBLPWR_N auf LOW, solange nichts anderes treibt.", "bb": [58.48, 36.77, 59.29, 37.07], "art": "widerstand", "unten": false }, { "ref": "R706", "titel": "Widerstand", "text": "Widerstand zwischen PS_HOLD und PS_HOLD_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [58.47, 35.23, 58.77, 36.04], "art": "widerstand", "unten": false }, { "ref": "R707", "titel": "Widerstand", "text": "Pull-down-Widerstand: hält PON_OPTION auf LOW, solange nichts anderes treibt.", "bb": [57.44, 36.25, 58.25, 36.56], "art": "widerstand", "unten": false }, { "ref": "R708", "titel": "Widerstand", "text": "Widerstand zwischen PM_RESIN_N und VOLUME_DOWN_N – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [25.12, 38.71, 25.94, 39.01], "art": "widerstand", "unten": false }, { "ref": "R709", "titel": "Widerstand", "text": "Widerstand zwischen JTAG_PS_HOLD und PS_HOLD_R – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [59.76, 35.15, 60.06, 35.97], "art": "widerstand", "unten": false }, { "ref": "R901", "titel": "Widerstand", "text": "Widerstand zwischen m0045 und m0068 – als Schutz-, Serien- oder Teilerwiderstand.", "bb": [45.97, 34.62, 46.79, 34.93], "art": "widerstand", "unten": false }, { "ref": "R902", "titel": "Widerstand", "text": "Serienwiderstand in einer USB-Datenleitung: dämpft Reflexionen und schützt den USB-Chip.", "bb": [45.97, 35.13, 46.79, 35.43], "art": "widerstand", "unten": false }, { "ref": "RT1901", "titel": "Thermistor (NTC)", "text": "Temperaturfühler für die Überwachung durch das Power-Management.", "bb": [57.87, 41.81, 58.68, 42.11], "art": "widerstand", "unten": false }, { "ref": "RT701", "titel": "Thermistor (NTC)", "text": "Temperaturabhängiger Widerstand: misst die Temperatur.", "bb": [53.9, 38.83, 54.2, 39.64], "art": "widerstand", "unten": true }, { "ref": "SB2801", "titel": "Lötbrücke", "text": "Lötpad-Brücke: kann mit dem Lötkolben geöffnet oder geschlossen werden, um eine Verbindung umzuschalten.", "bb": [29.24, 11.55, 29.55, 12.38], "art": "loetbruecke", "unten": true }, { "ref": "SOC1", "titel": "Linux-Prozessor Qualcomm QRB2210", "text": "Mikroprozessor (MPU) mit 4 Kernen ARM Cortex-A53 bis 2 GHz und Grafikprozessor – darauf läuft Debian Linux. Er arbeitet mit dem Mikrocontroller zusammen.", "bb": [28.37, 24.04, 40.22, 35.49], "art": "chip", "unten": false }, { "ref": "U1101", "titel": "Pegelwandler (Unterseite)", "text": "Übersetzt Signale zwischen 1,8 V (Linux-Prozessor) und 3,3 V (Mikrocontroller).", "bb": [29.26, 15.7, 31.66, 17.8], "art": "chip", "unten": true, "pads": [[31.31, 16.75, 0.7, 0.2], [31.26, 16.05, 0.3, 0.7], [31.26, 17.45, 0.2, 0.7], [29.66, 16.05, 0.2, 0.7], [30.06, 16.05, 0.2, 0.7], [30.86, 16.05, 0.2, 0.7], [30.86, 17.45, 0.2, 0.7], [30.06, 17.45, 0.2, 0.7], [30.46, 17.45, 0.2, 0.7], [29.66, 17.45, 0.2, 0.7], [30.46, 16.05, 0.2, 0.7], [29.61, 16.75, 0.7, 0.2]] }, { "ref": "U1102", "titel": "Pegelwandler (Unterseite)", "text": "Übersetzt Signale zwischen 1,8 V und 3,3 V.", "bb": [34.09, 15.84, 37.69, 18.34], "art": "chip", "unten": true, "pads": [[37.11, 17.09, 1.15, 0.6], [34.66, 16.14, 1.15, 0.6], [37.11, 16.14, 1.15, 0.6], [37.11, 18.04, 1.15, 0.6], [34.66, 18.04, 1.15, 0.6], [34.66, 17.09, 1.15, 0.6]] }, { "ref": "U2501", "titel": "Referenzspannung (Unterseite)", "text": "Liefert eine genaue Referenzspannung für den ADC des Mikrocontrollers.", "bb": [23.22, 43.86, 25.92, 45.56], "art": "chip", "unten": true, "pads": [[23.67, 45.36, 0.9, 0.4], [25.47, 44.06, 0.9, 0.4], [23.67, 44.06, 0.9, 0.4], [23.67, 44.71, 0.9, 0.4], [25.47, 44.71, 0.9, 0.4], [25.47, 45.36, 0.9, 0.4]] }, { "ref": "U2601", "titel": "ESD-Schutz USB-C", "text": "Schützt die Leitungen der USB-C-Buchse vor elektrostatischen Entladungen.", "bb": [7.03, 30.17, 9.23, 31.73], "art": "chip", "unten": false, "pads": [[8.63, 30.51, 0.2, 0.68], [8.63, 31.39, 0.2, 0.68], [9.13, 30.51, 0.2, 0.68], [9.13, 31.39, 0.2, 0.68], [7.13, 30.51, 0.2, 0.68], [7.13, 31.39, 0.2, 0.68], [7.63, 30.51, 0.2, 0.68], [7.63, 31.39, 0.2, 0.68], [8.13, 30.95, 0.4, 1.55], [8.13, 30.51, 0.4, 0.68]] }, { "ref": "U2602", "titel": "ESD-Schutz USB-C", "text": "Schützt die Leitungen der USB-C-Buchse vor elektrostatischen Entladungen.", "bb": [8.47, 35.63, 10.02, 37.83], "art": "chip", "unten": false, "pads": [[9.68, 36.23, 0.68, 0.2], [8.81, 36.23, 0.68, 0.2], [9.68, 35.73, 0.68, 0.2], [8.81, 35.73, 0.68, 0.2], [9.68, 37.73, 0.68, 0.2], [8.81, 37.73, 0.68, 0.2], [9.68, 37.23, 0.68, 0.2], [8.81, 37.23, 0.68, 0.2], [9.68, 36.73, 0.68, 0.4], [9.25, 36.73, 1.55, 0.4]] }, { "ref": "U2604", "titel": "ESD-Schutz USB-C", "text": "Schützt die Leitungen der USB-C-Buchse vor elektrostatischen Entladungen.", "bb": [9.13, 39.99, 11.13, 41.29], "art": "chip", "unten": false, "pads": [[10.87, 41.14, 0.53, 0.3], [9.4, 40.64, 0.53, 0.3], [9.4, 41.14, 0.53, 0.3], [10.13, 40.64, 0.45, 1.3], [9.4, 40.14, 0.53, 0.3], [10.87, 40.64, 0.53, 0.3], [10.87, 40.14, 0.53, 0.3]] }, { "ref": "U2605", "titel": "ESD-Schutz (Unterseite)", "text": "Schützt die Kamera-/Display-Leitungen vor elektrostatischen Entladungen.", "bb": [6.58, 13.52, 8.14, 15.72], "art": "chip", "unten": true, "pads": [[6.92, 15.12, 0.68, 0.2], [7.8, 15.12, 0.68, 0.2], [6.92, 15.62, 0.68, 0.2], [7.8, 15.62, 0.68, 0.2], [6.92, 13.62, 0.68, 0.2], [7.8, 13.62, 0.68, 0.2], [6.92, 14.12, 0.68, 0.2], [7.8, 14.12, 0.68, 0.2], [7.36, 14.62, 1.55, 0.4], [6.92, 14.62, 0.68, 0.4]] }, { "ref": "U2606", "titel": "ESD-Schutz (Unterseite)", "text": "Schützt die Kamera-/Display-Leitungen vor elektrostatischen Entladungen.", "bb": [15.12, 32.53, 16.68, 34.73], "art": "chip", "unten": true, "pads": [[15.46, 34.13, 0.68, 0.2], [16.34, 34.13, 0.68, 0.2], [15.46, 34.63, 0.68, 0.2], [16.34, 34.63, 0.68, 0.2], [15.46, 33.13, 0.68, 0.2], [16.34, 33.13, 0.68, 0.2], [15.46, 32.63, 0.68, 0.2], [16.34, 32.63, 0.68, 0.2], [15.9, 33.63, 1.55, 0.4], [16.34, 33.63, 0.68, 0.4]] }, { "ref": "U2607", "titel": "ESD-Schutz (Unterseite)", "text": "Schützt die Kamera-/Display-Leitungen vor elektrostatischen Entladungen.", "bb": [6.58, 19.84, 8.14, 21.14], "art": "chip", "unten": true, "pads": [[7.8, 19.94, 0.68, 0.2], [6.92, 19.94, 0.68, 0.2], [6.92, 20.44, 0.68, 0.2], [7.8, 20.44, 0.68, 0.2], [7.75, 20.94, 0.78, 0.4], [6.97, 20.94, 0.78, 0.4]] }, { "ref": "U2608", "titel": "ESD-Schutz (Unterseite)", "text": "Schützt die Kamera-/Display-Leitungen vor elektrostatischen Entladungen.", "bb": [5.68, 24.95, 7.24, 27.15], "art": "chip", "unten": true, "pads": [[6.02, 26.55, 0.68, 0.2], [6.9, 26.55, 0.68, 0.2], [6.02, 27.05, 0.68, 0.2], [6.9, 27.05, 0.68, 0.2], [6.02, 25.05, 0.68, 0.2], [6.9, 25.05, 0.68, 0.2], [6.02, 25.55, 0.68, 0.2], [6.9, 25.55, 0.68, 0.2], [6.02, 26.05, 0.68, 0.4], [6.46, 26.05, 1.55, 0.4]] }, { "ref": "U2609", "titel": "ESD-Schutz (Unterseite)", "text": "Schützt die Kamera-/Display-Leitungen vor elektrostatischen Entladungen.", "bb": [15.12, 17.29, 16.68, 19.49], "art": "chip", "unten": true, "pads": [[16.34, 17.89, 0.68, 0.2], [15.46, 17.89, 0.68, 0.2], [16.34, 17.39, 0.68, 0.2], [15.46, 17.39, 0.68, 0.2], [16.34, 19.39, 0.68, 0.2], [15.46, 19.39, 0.68, 0.2], [16.34, 18.89, 0.68, 0.2], [15.46, 18.89, 0.68, 0.2], [16.34, 18.39, 0.68, 0.4], [15.9, 18.39, 1.55, 0.4]] }, { "ref": "U2610", "titel": "ESD-Schutz (Unterseite)", "text": "Schützt die Kamera-/Display-Leitungen vor elektrostatischen Entladungen.", "bb": [15.12, 24.91, 16.68, 27.11], "art": "chip", "unten": true, "pads": [[16.34, 25.51, 0.68, 0.2], [15.46, 25.51, 0.68, 0.2], [16.34, 27.01, 0.68, 0.2], [15.46, 27.01, 0.68, 0.2], [16.34, 26.51, 0.68, 0.2], [15.46, 26.51, 0.68, 0.2], [16.34, 25.01, 0.68, 0.2], [15.46, 25.01, 0.68, 0.2], [16.34, 26.01, 0.68, 0.4], [15.9, 26.01, 1.55, 0.4]] }, { "ref": "U2611", "titel": "ESD-Schutz (Unterseite)", "text": "Schützt die Kamera-/Display-Leitungen vor elektrostatischen Entladungen.", "bb": [17.78, 41.08, 19.98, 42.64], "art": "chip", "unten": true, "pads": [[19.88, 42.3, 0.2, 0.68], [19.88, 41.42, 0.2, 0.68], [19.38, 42.3, 0.2, 0.68], [19.38, 41.42, 0.2, 0.68], [18.38, 42.3, 0.2, 0.68], [18.38, 41.42, 0.2, 0.68], [17.88, 42.3, 0.2, 0.68], [17.88, 41.42, 0.2, 0.68], [18.88, 41.86, 0.4, 1.55], [18.88, 42.3, 0.4, 0.68]] }, { "ref": "U2612", "titel": "ESD-Schutz (Unterseite)", "text": "Schützt die Kamera-/Display-Leitungen vor elektrostatischen Entladungen.", "bb": [15.22, 40.2, 16.78, 42.4], "art": "chip", "unten": true, "pads": [[16.44, 40.3, 0.68, 0.2], [15.56, 40.3, 0.68, 0.2], [16.44, 40.8, 0.68, 0.2], [15.56, 40.8, 0.68, 0.2], [16.44, 41.8, 0.68, 0.2], [15.56, 41.8, 0.68, 0.2], [16.44, 42.3, 0.68, 0.2], [15.56, 42.3, 0.68, 0.2], [16, 41.3, 1.55, 0.4], [16.44, 41.3, 0.68, 0.4]] }, { "ref": "U2801", "titel": "Schaltregler (Unterseite)", "text": "Erzeugt eine Systemspannung aus 5 V.", "bb": [25.3, 11.12, 27.8, 14.72], "art": "chip", "unten": true, "pads": [[25.6, 14.15, 0.6, 1.15], [26.55, 14.15, 0.6, 1.15], [27.5, 11.7, 0.6, 1.15], [27.5, 14.15, 0.6, 1.15], [25.6, 11.7, 0.6, 1.15], [26.55, 11.7, 0.6, 1.15]] }, { "ref": "U2802", "titel": "Schaltregler 3,8 V (Unterseite)", "text": "Erzeugt 3,8 V für das Power-Management.", "bb": [33.23, 9.94, 35.73, 13.54], "art": "chip", "unten": true, "pads": [[33.53, 12.97, 0.6, 1.15], [35.43, 10.52, 0.6, 1.15], [35.43, 12.97, 0.6, 1.15], [33.53, 10.52, 0.6, 1.15], [34.48, 10.52, 0.6, 1.15], [34.48, 12.97, 0.6, 1.15]] }, { "ref": "U2803", "titel": "Schaltregler 5 V", "text": "Macht aus VIN (7 … 24 V) effizient 5 V.", "bb": [24.14, 6.35, 26.94, 9.75], "art": "chip", "unten": false, "pads": [[26.79, 9.44, 0.3, 0.62], [26.29, 9.44, 0.3, 0.62], [25.79, 9.44, 0.3, 0.62], [25.29, 6.66, 0.3, 0.62], [25.29, 9.44, 0.3, 0.62], [24.29, 9.44, 0.3, 0.62], [24.29, 6.66, 0.3, 0.62], [25.79, 6.66, 0.3, 0.62], [26.29, 6.66, 0.3, 0.62], [26.79, 6.66, 0.3, 0.62], [24.79, 6.66, 0.3, 0.62], [25.54, 8.05, 2.5, 1.3], [24.79, 9.44, 0.3, 0.62]] }, { "ref": "U2901", "titel": "WLAN-/Bluetooth-Modul", "text": "WCBN3536A: WLAN 5 (2,4 und 5 GHz) und Bluetooth 5.1 für den Linux-Teil.", "bb": [5.83, 6.19, 17.12, 21.53], "art": "schild", "unten": false }, { "ref": "U3001", "titel": "USB-C-Brücke ANX7625", "text": "Gibt das Bild des Prozessors über USB-C aus (DisplayPort) – so lässt sich ein Monitor anschließen.", "bb": [14.51, 34.45, 17.56, 37.5], "art": "chip", "unten": false }, { "ref": "U3004", "titel": "Spannungsregler 3,0 V", "text": "Versorgung der USB-C-Brücke.", "bb": [8.3, 25.39, 11.9, 27.89], "art": "chip", "unten": false, "pads": [[8.88, 25.7, 1.15, 0.6], [8.88, 27.59, 1.15, 0.6], [11.33, 27.59, 1.15, 0.6], [8.88, 26.64, 1.15, 0.6], [11.33, 25.7, 1.15, 0.6]] }, { "ref": "Y2501", "titel": "Quarz 16 MHz (Unterseite)", "text": "Takt für den STM32-Mikrocontroller.", "bb": [49.94, 8.56, 52.84, 12.16], "art": "quarzsmd", "unten": true }, { "ref": "Y2502", "titel": "Uhrenquarz 32,768 kHz (Unterseite)", "text": "Takt für die Echtzeituhr (RTC) des Mikrocontrollers.", "bb": [50.89, 12.94, 52.54, 16.99], "art": "quarzsmd", "unten": true }, { "ref": "Y3001", "titel": "Quarz", "text": "Takt der USB-C-Brücke ANX7625.", "bb": [13.45, 28.25, 16.25, 31.85], "art": "quarzsmd", "unten": false }, { "ref": "Y701", "titel": "Quarz", "text": "Haupttakt des Power-Management-ICs und des Prozessors.", "bb": [56.88, 32.37, 58.68, 33.77], "art": "quarzsmd", "unten": false }], "aufdruck": [["UNO Q", 33, 46.5, 3, 800]], "leds": {}, "ports": { "A": ["–", "–", "–", "–", "A0", "A1", "A2", "A3", "–", "–", "–", "D5", "D4", "–", "–", "–"], "B": ["D3", "D6", "D7", "D2", "D8", "–", "D1", "D0", "D9", "D10", "SCL", "SDA", "–", "D13", "D12", "D11"], "C": ["A5", "A4", "MISO", "MOSI", "–", "–", "–", "–", "–", "–", "–", "–", "–", "–", "–", "–"], "D": ["–", "SCK", "–", "–", "–", "–", "–", "–", "–", "–", "–", "–", "QW-SCL", "QW-SDA", "–", "–"] }, "busse": { "uart": { "pins": ["D0", "D1"], "rollen": { "D0": "RX – empfangen", "D1": "TX – senden" }, "tx": ["D1"], "rx": ["D0"], "serial": "Serial1" }, "i2c": { "pins": ["SDA", "SCL", "A4", "A5", "QW-SDA", "QW-SCL"], "rollen": { "SDA": "SDA – Daten (I2C2)", "SCL": "SCL – Takt (I2C2)", "A4": "SDA (I2C3)", "A5": "SCL (I2C3)", "QW-SDA": "SDA (I2C4)", "QW-SCL": "SCL (I2C4)" }, "sda": ["SDA"], "scl": ["SCL"] }, "spi": { "pins": ["D10", "D11", "D12", "D13", "ICSP1", "ICSP3", "ICSP4"], "rollen": { "D10": "SS", "D11": "MOSI", "D12": "MISO", "D13": "SCK" }, "ss": ["D10"], "sck": ["D13"], "mosi": ["D11"], "miso": ["D12"], "cs": 10 } }, "uartHinweis": "Beim UNO Q läuft die Verbindung zum PC über den Linux-Teil. Die Pins D0/D1 sind eine eigene UART des Mikrocontrollers (USART1). Achtung: 3,3-V-Logik!" }];

  // ../../../tmp/claude-0/-home-user/951d0b4a-c137-5334-b3a3-a200e0069766/scratchpad/zwilling/pins.js
  var FAEHIGKEITEN = {
    digital: { name: "Digital", farbe: "#3dff9a", text: "Kann als digitaler Eingang oder Ausgang benutzt werden (pinMode, digitalWrite, digitalRead)." },
    analog: { name: "Analog", farbe: "#ffbf3c", text: "Analog-Eingang: analogRead() liefert einen Zahlenwert für die Spannung am Pin." },
    pwm: { name: "PWM", farbe: "#ff3448", text: "Hardware-PWM: analogWrite(pin, 0…255) erzeugt ein Rechtecksignal mit einstellbarem Tastgrad." },
    int: { name: "Interrupt", farbe: "#c77dff", text: "Externer Interrupt: attachInterrupt(digitalPinToInterrupt(pin), isr, modus)." },
    uart: { name: "UART", farbe: "#38c6ff", text: "Serielle Schnittstelle (RX/TX)." },
    i2c: { name: "I²C", farbe: "#6f86ff", text: "I²C-Bus mit SDA und SCL – Bibliothek Wire." },
    spi: { name: "SPI", farbe: "#ff8fd0", text: "SPI-Bus mit MOSI, MISO, SCK, SS – Bibliothek SPI." },
    power: { name: "Versorgung", farbe: "#8193a6", text: "Spannungsversorgung, Masse oder Referenz – kein programmierbarer Pin." }
  };
  var ARCH = {
    avr: {
      name: "AVR (8 Bit)",
      breite: 8,
      regs: [
        { rolle: "dir", name: (p2) => `DDR${p2}`, hilfe: "Richtung: 1 = Ausgang, 0 = Eingang" },
        { rolle: "out", name: (p2) => `PORT${p2}`, hilfe: "Ausgang: 1 = HIGH · Eingang: 1 = Pull-up an" },
        { rolle: "in", name: (p2) => `PIN${p2}`, hilfe: "nur lesen: tatsächlicher Pegel an den Pins (? = schwebt)" }
      ],
      portText: (p2) => `Port ${p2} steuert acht Pins gleichzeitig – jedes Bit gehört zu einem Pin.`,
      pinName: (p2, b) => `P${p2}${b}`
    },
    ra: {
      name: "Renesas RA (32 Bit)",
      breite: 16,
      regs: [
        { rolle: "dir", name: (p2) => `PORT${p2}.PDR`, hilfe: "Port Direction: 1 = Ausgang, 0 = Eingang" },
        { rolle: "out", name: (p2) => `PORT${p2}.PODR`, hilfe: "Port Output Data: 1 = HIGH" },
        { rolle: "pull", name: (p2) => `PCR (PFS)`, hilfe: "Pull-up: steht beim RA in einem eigenen Register je Pin (PmnPFS.PCR)" },
        { rolle: "in", name: (p2) => `PORT${p2}.PIDR`, hilfe: "Port Input Data – nur lesen (? = schwebt)" }
      ],
      portText: (p2) => `Port ${p2} hat 16 Pins (P${p2}00 … P${p2}15) – jedes Bit eines 16-Bit-Registers gehört zu einem Pin.`,
      pinName: (p2, b) => `P${p2}${String(b).padStart(2, "0")}`
    },
    stm32: {
      name: "STM32 (32 Bit)",
      breite: 16,
      regs: [
        { rolle: "dir", name: (p2) => `GPIO${p2}->MODER`, hilfe: "2 Bit je Pin: 00 Eingang · 01 Ausgang · 10 Sonderfunktion · 11 Analog (nach Reset)", zwei: true },
        { rolle: "out", name: (p2) => `GPIO${p2}->ODR`, hilfe: "Output Data: 1 = HIGH" },
        { rolle: "pull", name: (p2) => `GPIO${p2}->PUPDR`, hilfe: "2 Bit je Pin: 00 kein Widerstand · 01 Pull-up · 10 Pull-down", zwei: true },
        { rolle: "in", name: (p2) => `GPIO${p2}->IDR`, hilfe: "Input Data – nur lesen (? = schwebt)" }
      ],
      portText: (p2) => `GPIO${p2} hat 16 Pins (P${p2}0 … P${p2}15). MODER und PUPDR brauchen 2 Bit je Pin, ODR und IDR 1 Bit.`,
      pinName: (p2, b) => `P${p2}${b}`
    }
  };
  var BUSSE = {
    uart: {
      titel: "UART – serielle Schnittstelle",
      text: `Zwei Geräte, zwei Leitungen, kein Takt: Jede Seite sendet auf <b>TX</b> und empfängt auf <b>RX</b> –
      deshalb werden die Leitungen <b>über Kreuz</b> verbunden (TX → RX). Weil kein Takt mitläuft, müssen beide dieselbe
      <b>Baudrate</b> einstellen (z. B. 9600 Bit/s). Jedes Byte steckt in einem Rahmen: <b>Startbit</b> (LOW),
      8 Datenbits mit dem <b>niederwertigsten Bit zuerst</b>, <b>Stoppbit</b> (HIGH). In Ruhe ist die Leitung HIGH.`,
      code: (s) => `void setup() {
  ${s}.begin(9600);        // 9600 Bit/s, 8N1
}

void loop() {
  ${s}.print('A');         // sendet 0x41 auf TX
  if (${s}.available()) {  // Byte auf RX angekommen?
    char c = ${s}.read();
    ${s}.println(c);
  }
  delay(1000);
}`
    },
    i2c: {
      titel: "I²C – Zweidraht-Bus",
      text: `Zwei Leitungen für <b>viele Geräte</b>: <b>SDA</b> (Daten) und <b>SCL</b> (Takt, vom Master erzeugt).
      Jeder Slave hat eine <b>7-Bit-Adresse</b> (z. B. 0x27 für ein LCD, 0x76 für einen BME280).
      Ablauf: <b>Start</b> (SDA fällt, während SCL HIGH ist) → Adresse + R/W-Bit → <b>ACK</b> vom Slave (zieht SDA auf LOW) →
      Datenbytes, jeweils mit ACK → <b>Stopp</b> (SDA steigt, während SCL HIGH ist). Das höchstwertige Bit kommt zuerst.`,
      hinweis: "Die Leitungen sind Open-Drain: Geräte ziehen nur auf LOW, Pull-up-Widerstände (meist 4,7 kΩ) ziehen auf HIGH. Viele Module haben sie schon drauf.",
      code: () => `#include <Wire.h>

void setup() {
  Wire.begin();                    // Arduino ist Master
}

void loop() {
  Wire.beginTransmission(0x27);    // Adresse des Slaves
  Wire.write(0x41);                // ein Datenbyte
  byte fehler = Wire.endTransmission(); // 0 = ACK erhalten
  delay(1000);
}`
    },
    spi: {
      titel: "SPI – schneller Vierdraht-Bus",
      text: `Vier Leitungen, <b>Vollduplex</b>: Mit jedem Taktimpuls auf <b>SCK</b> schiebt der Master ein Bit über
      <b>MOSI</b> hinaus und bekommt gleichzeitig ein Bit über <b>MISO</b> zurück. Welcher Slave antwortet, bestimmt die
      <b>SS</b>-Leitung (Chip Select, LOW = ausgewählt) – jeder Slave braucht eine eigene. Im <b>Modus 0</b> wird bei
      steigender Flanke gelesen, das höchstwertige Bit kommt zuerst.`,
      hinweis: "Typisch für SD-Karten, Displays und RFID-Leser (RC522).",
      code: (cs2) => `#include <SPI.h>
const int CS = ${cs2};

void setup() {
  pinMode(CS, OUTPUT);
  digitalWrite(CS, HIGH);           // kein Slave ausgewählt
  SPI.begin();
}

void loop() {
  SPI.beginTransaction(SPISettings(1000000, MSBFIRST, SPI_MODE0));
  digitalWrite(CS, LOW);            // Slave auswählen
  byte antwort = SPI.transfer(0x41);// senden und gleichzeitig empfangen
  digitalWrite(CS, HIGH);
  SPI.endTransaction();
  delay(1000);
}`
    }
  };

  // ../../../tmp/claude-0/-home-user/951d0b4a-c137-5334-b3a3-a200e0069766/scratchpad/zwilling/quellen.js
  var DOKUMENTE = {
    uno: { titel: "Arduino UNO R3", url: "https://docs.arduino.cc/hardware/uno-rev3/", art: "Board-Dokumentation" },
    mega: { titel: "Arduino Mega 2560 Rev3", url: "https://docs.arduino.cc/hardware/mega-2560/", art: "Board-Dokumentation" },
    nano: { titel: "Arduino Nano R4", url: "https://docs.arduino.cc/hardware/nano-r4/", art: "Board-Dokumentation" },
    unoq: { titel: "Arduino UNO Q", url: "https://docs.arduino.cc/hardware/uno-q/", art: "Board-Dokumentation" },
    atmega328p: { titel: "ATmega328P Datasheet", url: "https://ww1.microchip.com/downloads/en/devicedoc/atmel-7810-automotive-microcontrollers-atmega328p_datasheet.pdf", art: "Datenblatt 7810D" },
    atmega2560: { titel: "ATmega2560 Datasheet", url: "https://www.microchip.com/bin/mchp/product-ds.ATmega2560.pdf", art: "Datenblatt DS40002211A" },
    ra4m1: { titel: "RA4M1 Group Datasheet", url: "https://www.renesas.com/en/document/dst/ra4m1-group-datasheet", art: "Datenblatt" },
    stm32u585: { titel: "STM32U585 Datasheet", url: "https://www.st.com/resource/en/datasheet/stm32u585ai.pdf", art: "Datenblatt" },
    raManual: { titel: "RA4M1 Hardware Manual", url: "https://www.renesas.com/en/document/mah/renesas-ra4m1-group-users-manual-hardware?language=en", art: "Hardware-Handbuch Rev. 1.10" },
    stmManual: { titel: "STM32U5 Reference Manual (RM0456)", url: "https://www.st.com/resource/en/reference_manual/rm0456-stm32u575585-armbased-32bit-mcus-stmicroelectronics.pdf", art: "Referenzhandbuch Rev. 6" }
  };
  var ZUORDNUNG = {
    uno: { mcu: "atmega328p" },
    mega: { mcu: "atmega2560" },
    nano: { mcu: "ra4m1" },
    unoq: { mcu: "stm32u585" }
  };
  function pinDokumente(boardId) {
    const zuordnung = ZUORDNUNG[boardId];
    if (!zuordnung) return [];
    const ids = [boardId, zuordnung.mcu];
    return [...new Set(ids)].map((id2) => DOKUMENTE[id2]).filter(Boolean);
  }
  var AVR_SEITEN = {
    uno: { B: "72", C: "73", D: "73" },
    mega: { A: "96", B: "96", C: "97", D: "97", E: "97", F: "98", G: "98", H: "98–99", J: "99", K: "99", L: "100" }
  };
  function registerHinweis(boardId, pin) {
    if (!pin?.port || pin.typ !== "io" || !Number.isInteger(pin.bit)) return null;
    const p2 = pin.port;
    if (AVR_SEITEN[boardId]?.[p2]) {
      return {
        dokument: DOKUMENTE[ZUORDNUNG[boardId].mcu],
        seiten: AVR_SEITEN[boardId][p2],
        suchwort: `DDR${p2}, PORT${p2}, PIN${p2}`,
        abschnitt: "13.4 Register Description"
      };
    }
    if (boardId === "nano") {
      const bit = String(pin.bit).padStart(2, "0");
      return {
        dokument: DOKUMENTE.raManual,
        seiten: "357–358, 361",
        suchwort: `P${p2}PDR, P${p2}PODR, P${p2}PIDR, P${p2}${bit}PFS`,
        abschnitt: "19.2 Port Control Registers"
      };
    }
    if (boardId === "unoq") {
      return {
        dokument: DOKUMENTE.stmManual,
        seiten: "633, 635–636",
        suchwort: `GPIO${p2}_MODER, GPIO${p2}_PUPDR, GPIO${p2}_IDR, GPIO${p2}_ODR`,
        abschnitt: "13.4 GPIO registers"
      };
    }
    return null;
  }
  var BEFEHLSREFERENZEN = {
    uno: { titel: "AVR Instruction Set Manual", url: "https://onlinedocs.microchip.com/oxy/GUID-0B644D8F-67E7-49E6-82C9-1B2B9ABE6A0D-en-US-23/index.html" },
    mega: { titel: "AVR Instruction Set Manual", url: "https://onlinedocs.microchip.com/oxy/GUID-0B644D8F-67E7-49E6-82C9-1B2B9ABE6A0D-en-US-23/index.html" },
    nano: { titel: "Cortex-M4 Instruction Set", url: "https://developer.arm.com/documentation/dui0553/latest/the-cortex-m4-instruction-set" },
    unoq: { titel: "Cortex-M33 Devices Generic User Guide", url: "https://developer.arm.com/documentation/100235/latest/" }
  };
  function befehlsreferenz(boardId) {
    return BEFEHLSREFERENZEN[boardId] || null;
  }

  // ../../../tmp/claude-0/-home-user/951d0b4a-c137-5334-b3a3-a200e0069766/scratchpad/zwilling/app.js
  function pinQuellenAnzeige(pin) {
    const dokumente = pinDokumente(B2?.id);
    if (!dokumente.length) return "";
    const register = registerHinweis(B2.id, pin);
    if (register && !dokumente.some((d2) => d2.url === register.dokument.url)) dokumente.push(register.dokument);
    return `<div class="quellen"><strong>Quellen zum Pin</strong>
    <ul>${dokumente.map((d2) => `<li><a href="${d2.url}" target="_blank" rel="noopener noreferrer">${d2.titel} ↗</a><small>${d2.art}${d2.url === register?.dokument.url ? ` · S. ${register.seiten}` : ""}</small></li>`).join("")}</ul>
    ${register ? `<p><b>GPIO-Register</b> · Suchbegriffe: ${register.suchwort}<br>
      ${register.abschnitt}
      <small>Gedruckte Seitenzahlen der genannten Ausgabe.</small></p>` : `<p>Für diesen Anschluss ist kein GPIO-Register hinterlegt.</p>`}
    </div>`;
  }
  var $ = (s) => document.querySelector(s);
  var S2 = 0.1;
  var istDunkel = () => window.farbschema ? window.farbschema.istDunkel() : true;
  var css = (n2) => getComputedStyle(document.documentElement).getPropertyValue(n2).trim();
  var C2 = (h) => new Kr(h);
  var HOEHE_LEISTE = 2.4;
  var PCB = 1.6;
  var B2 = null;
  var arch = null;
  var pinNachKey = {};
  var zustand = {};
  var aussen = {};
  var gewaehlt = null;
  var filter = null;
  var bus = null;
  var abspielen = null;
  var pegelBus = {};
  var intDemo = { modus: "FALLING", zaehler: 0 };
  var pwmWert = 128;
  var adcVolt = 2.5;
  var hoverPin = null;
  var welt = (x, y2, h = 0) => new Ci((x - B2.w / 2) * S2, h * S2, -(y2 - B2.h / 2) * S2);
  var icspName = () => B2.id === "unoq" ? "JSPI" : "ICSP";
  var pinLabel = (p2) => p2.icsp ? `${icspName()} ${p2.icsp}` : p2.id;
  function zst(port, bit) {
    zustand[port] = zustand[port] || {};
    if (!zustand[port][bit]) zustand[port][bit] = { dir: B2.mcu.arch === "stm32" ? 3 : 0, out: 0, pull: 0 };
    return zustand[port][bit];
  }
  function pegel(port, bit) {
    const z2 = zst(port, bit);
    if (z2.dir === 1) return z2.out;
    if (z2.dir === 3) return 0;
    const a = aussen[port + "_" + bit];
    if (a !== void 0) return a;
    const pull = B2.mcu.arch === "avr" ? z2.out : z2.pull;
    return pull ? 1 : null;
  }
  var istAusgang = (p2) => p2.port && zst(p2.port, p2.bit).dir === 1;
  var szeneEl = $("#szene");
  var renderer = new ec({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = Je;
  szeneEl.prepend(renderer.domElement);
  var szene = new rc();
  var kamera = new Js(38, 1, 0.05, 300);
  var steuerung = new OrbitControls(kamera, renderer.domElement);
  steuerung.enableDamping = true;
  steuerung.minDistance = 1.5;
  steuerung.maxDistance = 40;
  szene.add(new ep(16777215, 6976384, 1.5));
  var sonne = new mp(16777215, 1.9);
  sonne.position.set(-4, 9, 6);
  szene.add(sonne);
  var gegen = new mp(12112127, 0.6);
  gegen.position.set(5, -6, -6);
  szene.add(gegen);
  var gitter;
  function gitterFaerben() {
    if (gitter) szene.remove(gitter);
    gitter = istDunkel() ? new Om(24, 48, 7017760, 2042680) : new Om(24, 48, 15977940, 13884902);
    gitter.position.y = -1.6;
    szene.add(gitter);
  }
  gitterFaerben();
  document.addEventListener("farbschemawechsel", () => {
    gitterFaerben();
    alleFarben();
    renderBus();
  });
  var boardGruppe = new jl();
  szene.add(boardGruppe);
  var mat = (farbe, o = {}) => new pd({ color: farbe, roughness: 0.6, metalness: 0.1, ...o });
  var M2 = {
    metall: mat(13159634, { metalness: 0.85, roughness: 0.3 }),
    schwarz: mat(1382170, { roughness: 0.75 }),
    chip: mat(1776928, { roughness: 0.7 }),
    gold: mat(14267226, { metalness: 0.9, roughness: 0.3 }),
    widerstand: mat(1710618, { roughness: 0.5 }),
    kondensator: mat(11568213, { roughness: 0.6 }),
    spule: mat(3816770, { roughness: 0.5 }),
    diode: mat(2763310, { roughness: 0.5 }),
    varistor: mat(7301730, { roughness: 0.6 }),
    sicherung: mat(3116858),
    resonator: mat(2781147),
    stecker: mat(15262416, { roughness: 0.7 }),
    elko: mat(2303531, { roughness: 0.5 }),
    sockel: mat(2369324),
    loetzinn: mat(12172482, { metalness: 0.9, roughness: 0.35 }),
    sonst: mat(5593439),
    rot: mat(12987451),
    weiss: mat(15658734, { roughness: 0.4 }),
    loch: mat(328965)
  };
  var EINHEIT = new ks(1, 1, 1);
  var bauteile = [];
  function bauteil(teile, titel, text) {
    (Array.isArray(teile) ? teile : [teile]).forEach((t2) => {
      t2.userData.bauteil = { titel, text };
      bauteile.push(t2);
    });
  }
  function quader(x1, x2, y1, y2, h1, h2, m, unten = false) {
    const k2 = new Bs(EINHEIT, m);
    const a = unten ? -PCB - h2 : h1, b = unten ? -PCB - h1 : h2;
    k2.scale.set(Math.max(0.05, x2 - x1) * S2, Math.max(0.02, b - a) * S2, Math.max(0.05, y2 - y1) * S2);
    k2.position.copy(welt((x1 + x2) / 2, (y1 + y2) / 2, (a + b) / 2));
    boardGruppe.add(k2);
    return k2;
  }
  function zylinder(x, y2, r, h1, h2, m, unten = false, achse = "y") {
    const k2 = new Bs(new pu(r * S2, r * S2, (h2 - h1) * S2, 28), m);
    const a = unten ? -PCB - h2 : h1, b = unten ? -PCB - h1 : h2;
    k2.position.copy(welt(x, y2, (a + b) / 2));
    if (achse === "x") k2.rotation.z = Math.PI / 2;
    boardGruppe.add(k2);
    return k2;
  }
  function textTextur(zeilen, breite, hoehe, kerbe = true) {
    const c = document.createElement("canvas");
    const px = 40;
    c.width = Math.max(64, Math.round(breite * px));
    c.height = Math.max(32, Math.round(hoehe * px));
    const g2 = c.getContext("2d");
    g2.fillStyle = "#1b1d20";
    g2.fillRect(0, 0, c.width, c.height);
    g2.fillStyle = "#c9ccd1";
    g2.textAlign = "center";
    g2.textBaseline = "middle";
    const n2 = zeilen.length;
    zeilen.forEach((z2, i) => {
      const fs = Math.min(c.height / (n2 + 1.2), c.width / Math.max(4, z2.length * 0.62)) * (i === 0 ? 1 : 0.75);
      g2.font = `${i === 0 ? 700 : 400} ${fs}px "JetBrains Mono", Consolas, monospace`;
      g2.fillText(z2, c.width / 2, c.height * (i + 1) / (n2 + 1));
    });
    if (kerbe) {
      g2.fillStyle = "#0b0c0e";
      g2.beginPath();
      g2.arc(c.width - c.height * 0.18, c.height * 0.2, c.height * 0.07, 0, 7);
      g2.fill();
    }
    const t2 = new Vh(c);
    t2.colorSpace = Je;
    t2.anisotropy = 4;
    return t2;
  }
  function texturMats(map, unten = false) {
    const o = mat(16777215, { map, roughness: 0.7 });
    return unten ? [M2.chip, M2.chip, M2.chip, o, M2.chip, M2.chip] : [M2.chip, M2.chip, o, M2.chip, M2.chip, M2.chip];
  }
  function platinenTextur(unten) {
    const PPM = Math.min(30, 2600 / Math.max(B2.w, B2.h));
    const c = document.createElement("canvas");
    c.width = Math.round(B2.w * PPM);
    c.height = Math.round(B2.h * PPM);
    const g2 = c.getContext("2d");
    const X2 = (x) => x * PPM, Y = (y2) => (B2.h - y2) * PPM;
    const grund = C2(B2.farbe);
    const hell = grund.clone().offsetHSL(0, 0, 0.04).getStyle(), dunkel = grund.clone().offsetHSL(0, 0, -0.04).getStyle();
    const v = g2.createLinearGradient(0, 0, c.width, c.height);
    v.addColorStop(0, hell);
    v.addColorStop(1, dunkel);
    g2.fillStyle = v;
    g2.fillRect(0, 0, c.width, c.height);
    if (!unten) {
      g2.strokeStyle = "rgba(140, 235, 240, .2)";
      g2.lineWidth = 0.45 * PPM;
      g2.lineCap = "round";
      g2.lineJoin = "round";
      B2.pins.filter((p2) => p2.chipPos && !p2.chipUnten).forEach((p2, i) => {
        const [cx, cy] = p2.chipPos;
        const ym = p2.y + (cy - p2.y) * (0.35 + i % 5 * 0.08);
        g2.beginPath();
        g2.moveTo(X2(p2.x), Y(p2.y));
        g2.lineTo(X2(p2.x), Y(ym));
        g2.lineTo(X2(cx), Y(ym));
        g2.lineTo(X2(cx), Y(cy));
        g2.stroke();
      });
    }
    B2.loecher.forEach(([x, y2, d2]) => {
      g2.fillStyle = "#c9a45a";
      g2.beginPath();
      g2.arc(X2(x), Y(y2), d2 * 0.8 * PPM, 0, 7);
      g2.fill();
    });
    g2.fillStyle = "#f2f6f7";
    g2.textBaseline = "middle";
    const text = (t3, x, y2, mm2, rot = 0, gew = 700, align = "center") => {
      g2.save();
      g2.translate(X2(x), Y(y2));
      g2.rotate(rot);
      g2.textAlign = align;
      g2.font = `${gew} ${mm2 * PPM}px "JetBrains Mono", Consolas, monospace`;
      g2.fillText(t3, 0, 0);
      g2.restore();
    };
    if (unten) {
      text(B2.name, B2.w / 2, B2.h / 2 + 1.5, Math.min(5, B2.h / 6), 0, 800);
      text("Unterseite", B2.w / 2, B2.h / 2 - 2.5, Math.min(1.6, B2.h / 12), 0, 400);
    } else {
      const reihe = B2.pins.filter((p2) => !p2.icsp && !p2.klein);
      reihe.forEach((p2) => {
        const nach = reihe.filter((q2) => q2 !== p2 && Math.hypot(q2.x - p2.x, q2.y - p2.y) < 2.7);
        const waagrecht = nach.length ? nach.every((q2) => Math.abs(q2.y - p2.y) < 0.5) : true;
        const pwm = p2.f.includes("pwm") ? "~" : "";
        let name = /^D\d+$/.test(p2.id) ? pwm + p2.id.slice(1) : p2.id;
        if (name === "NC") name = "";
        const mm2 = B2.w < 50 ? 1 : 1.2;
        if (waagrecht) {
          const oben = p2.y > B2.h / 2;
          text(name, p2.x, p2.y + (oben ? -1.9 : 1.9), mm2, -Math.PI / 2, 700, oben ? "right" : "left");
        } else {
          const links = p2.x < B2.w - 4;
          text(name, p2.x + (links ? -1.9 : 1.9), p2.y, mm2 * 0.9, 0, 700, links ? "right" : "left");
        }
      });
      (B2.aufdruck || []).forEach(([t3, x, y2, mm2, gew]) => text(t3, x, y2, mm2, 0, gew || 700));
    }
    const t2 = new Vh(c);
    t2.colorSpace = Je;
    t2.anisotropy = 8;
    t2.repeat.set(1 / B2.w, 1 / B2.h);
    return t2;
  }
  function platineBauen() {
    const form = new Su();
    const um = B2.umriss && B2.umriss.length > 2 ? B2.umriss : [[0, 0], [B2.w, 0], [B2.w, B2.h], [0, B2.h]];
    um.forEach(([x, y2], i) => i ? form.lineTo(x, y2) : form.moveTo(x, y2));
    B2.loecher.forEach(([x, y2, d2]) => {
      const h = new cu();
      h.absarc(x, y2, d2 / 2, 0, Math.PI * 2, true);
      form.holes.push(h);
    });
    const rand = new Bs(
      new Ku(form, { depth: PCB, bevelEnabled: false, curveSegments: 24 }),
      [mat(C2(B2.farbe).offsetHSL(0, 0, -0.08)), mat(C2(B2.farbe).offsetHSL(0, 0, -0.12))]
    );
    const lege = (m) => {
      m.rotation.x = -Math.PI / 2;
      m.scale.setScalar(S2);
      m.position.set(-B2.w / 2 * S2, 0, B2.h / 2 * S2);
    };
    lege(rand);
    rand.position.y = -PCB * S2;
    boardGruppe.add(rand);
    const oben = new Bs(new nd(form, 24), mat(16777215, { map: platinenTextur(false), roughness: 0.55 }));
    lege(oben);
    oben.position.y = 2e-3;
    boardGruppe.add(oben);
    const unten = new Bs(new nd(form, 24), mat(16777215, { map: platinenTextur(true), roughness: 0.6, side: d }));
    lege(unten);
    unten.position.y = -PCB * S2 - 2e-3;
    boardGruppe.add(unten);
  }
  var leds = {};
  var pinAn = (x, y2) => B2.pins.some((p2) => Math.abs(p2.x - x) < 0.4 && Math.abs(p2.y - y2) < 0.4);
  function teilBauen(t2) {
    const [x1, y1, x2, y2] = t2.bb, u2 = t2.unten;
    const w2 = x2 - x1, h = y2 - y1, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const kurz = Math.min(w2, h);
    const teile = [];
    const q2 = (a, b, c, d2, h1, h2, m) => {
      const k2 = quader(a, b, c, d2, h1, h2, m, u2);
      teile.push(k2);
      return k2;
    };
    switch (t2.art) {
      case "usbb":
        q2(x1, x2, y1, y2, 0, 10.9, M2.metall);
        q2(x1 - 0.1, x1 + 1.4, my - 3.5, my + 3.5, 2.5, 8.4, M2.schwarz);
        break;
      case "hohl": {
        q2(x1, x2, y1, y2, 0, 10.9, M2.schwarz);
        const z2 = zylinder(x1 - 0.05, my, 3.2, 0, 0.5, M2.loch, u2, "x");
        z2.position.y = welt(0, 0, 6.3).y;
        teile.push(z2);
        break;
      }
      case "usbc":
        q2(x1 + 0.2, x2 - 0.2, y1 + 0.2, y2 - 0.2, 0, 3.2, M2.metall);
        break;
      case "elko": {
        const r = kurz / 2 * 0.92;
        teile.push(zylinder(mx, my, r, 0, 6.2, M2.elko, u2));
        teile.push(zylinder(mx, my, r * 0.97, 6.2, 6.3, M2.metall, u2));
        break;
      }
      case "dil": {
        q2(x1 - 0.6, x2 + 0.6, y1 + 0.4, y2 - 0.4, 0, 3, M2.sockel);
        q2(x1 + 0.2, x2 - 0.2, y1 + 1.7, y2 - 1.7, 3.6, 6.9, texturMats(textTextur([B2.mcu.name.toUpperCase() + "-PU", "AVR · " + B2.mcu.flash + " Flash"], w2, h - 3.4)));
        (t2.pads || []).forEach(([px, py]) => {
          const o = py > my ? -0.9 : 0.9;
          q2(px - 0.25, px + 0.25, py - 0.15 + o, py + 0.15 + o, 3, 4.8, M2.metall);
        });
        break;
      }
      case "chip": {
        const viele = (t2.pads || []).length;
        const einzug = viele > 40 ? 1.3 : viele > 6 ? 0.45 : 0.1;
        const hoehe = kurz > 8 ? 1.3 : kurz > 3 ? 1 : 0.8;
        const m = t2.titel.match(/(ATmega\w+|RA4M1|STM32\w+|QRB\d+|LPDDR4|eMMC|PM\d+|LMV358|NCP1117|LP2985|LD1117|ANX\d+)/i);
        const zeigeText = m && w2 > 3.2 && h > 3.2;
        q2(
          x1 + einzug,
          x2 - einzug,
          y1 + einzug,
          y2 - einzug,
          0.05,
          hoehe,
          zeigeText ? texturMats(textTextur([m[1].toUpperCase()], w2 - 2 * einzug, h - 2 * einzug, false), u2) : M2.chip
        );
        if (viele && viele <= 128) t2.pads.forEach(([px, py, dx, dy]) => q2(px - dx / 2, px + dx / 2, py - dy / 2, py + dy / 2, 0, 0.25, M2.loetzinn));
        break;
      }
      case "buchse":
        q2(x1, x2, y1, y2, 0, HOEHE_LEISTE, M2.schwarz);
        break;
      case "stift":
        q2(x1, x2, y1, y2, 0, 1.2, M2.schwarz);
        (t2.pads || []).forEach(([px, py]) => {
          if (!pinAn(px, py)) q2(px - 0.32, px + 0.32, py - 0.32, py + 0.32, 1.2, 3.6, M2.gold);
        });
        break;
      case "kastell":
        (t2.pads || []).forEach(([px, py, dx, dy]) => {
          if (!pinAn(px, py)) q2(px - dx / 2, px + dx / 2, py - dy / 2, py + dy / 2, 0, 0.06, M2.gold);
        });
        break;
      case "loecher":
        if (t2.pads && t2.pads.length) t2.pads.forEach(([px, py, dx]) => teile.push(zylinder(px, py, Math.max(0.5, dx / 2), 0, 0.08, M2.gold, u2)));
        else q2(x1, x2, y1, y2, 0, 0.06, M2.gold);
        break;
      case "quarz":
        q2(x1 + 0.3, x2 - 0.3, y1 + 0.3, y2 - 0.3, 0, 3.6, M2.metall);
        break;
      case "quarzsmd":
        q2(x1, x2, y1, y2, 0, 0.8, M2.metall);
        break;
      case "resonator":
        q2(x1, x2, y1, y2, 0, 1.2, M2.resonator);
        break;
      case "taster":
        if (kurz > 4) {
          q2(x1 + 1, x2 - 1, y1 + 0.5, y2 - 0.5, 0, 3.4, M2.metall);
          teile.push(zylinder(mx, my, 1.7, 3.4, 4.2, M2.rot, u2));
        } else q2(x1, x2, y1, y2, 0, 1.6, M2.weiss);
        break;
      case "widerstand":
        q2(x1 + 0.1, x2 - 0.1, y1 + 0.1, y2 - 0.1, 0, 0.45, M2.widerstand);
        break;
      case "rnetz":
        q2(x1 + 0.1, x2 - 0.1, y1 + 0.1, y2 - 0.1, 0, 0.5, M2.widerstand);
        break;
      case "kondensator":
        q2(x1 + 0.1, x2 - 0.1, y1 + 0.1, y2 - 0.1, 0, 0.55, M2.kondensator);
        break;
      case "spule":
        q2(x1 + 0.1, x2 - 0.1, y1 + 0.1, y2 - 0.1, 0, 0.8, M2.spule);
        break;
      case "diode":
        q2(x1 + 0.1, x2 - 0.1, y1 + 0.1, y2 - 0.1, 0, 0.9, M2.diode);
        break;
      case "varistor":
        q2(x1 + 0.1, x2 - 0.1, y1 + 0.1, y2 - 0.1, 0, 0.6, M2.varistor);
        break;
      case "transistor":
        q2(x1 + 0.3, x2 - 0.3, y1 + 0.3, y2 - 0.3, 0, 0.9, M2.schwarz);
        break;
      case "sicherung":
        q2(x1 + 0.2, x2 - 0.2, y1 + 0.2, y2 - 0.2, 0, 1.4, M2.sicherung);
        break;
      case "stecker":
        q2(x1 + 0.2, x2 - 0.2, y1 + 0.2, y2 - 0.2, 0, 1.6, M2.stecker);
        break;
      case "antenne":
        q2(x1, x2, y1, y2, 0, 0.6, M2.schwarz);
        break;
      case "schild":
        q2(x1, x2, y1, y2, 0, 1.8, M2.metall);
        break;
      case "loetbruecke":
        q2(x1, x2, y1, y2, 0, 0.05, M2.gold);
        break;
      case "led": {
        const matrix = /^D27\d{3}$/.test(t2.ref);
        const m = mat(matrix ? 7171942 : 11053210, { emissive: 16762161, emissiveIntensity: 0, roughness: 0.3 });
        const e2 = matrix ? Math.min(w2, h) * 0.22 : 0.1;
        q2(x1 + e2, x2 - e2, y1 + e2, y2 - e2, 0, matrix ? 0.35 : 0.55, m);
        leds[t2.ref] = { m, x: mx, y: my, u: u2 };
        break;
      }
      default:
        q2(x1 + 0.1, x2 - 0.1, y1 + 0.1, y2 - 0.1, 0, 0.6, M2.sonst);
    }
    if (teile.length) bauteil(teile, t2.titel + (t2.unten ? " · Unterseite" : ""), t2.text);
  }
  var ledLicht = {};
  function ledSetzen(rolle, an, farbe) {
    const ref = B2.leds[rolle];
    if (!ref || !leds[ref]) return;
    const l = leds[ref];
    if (farbe) l.m.emissive.set(farbe);
    l.m.emissiveIntensity = an ? 2.4 : 0;
    if (!ledLicht[rolle]) {
      const li2 = new dp(farbe || 16762161, 0, 1);
      li2.position.copy(welt(l.x, l.y, l.u ? -PCB - 2 : 2));
      boardGruppe.add(li2);
      ledLicht[rolle] = li2;
    }
    ledLicht[rolle].intensity = an ? 0.6 : 0;
  }
  var pickbar = [];
  function pinsBauen() {
    const artVon = Object.fromEntries(B2.parts.map((t2) => [t2.ref, t2.art]));
    B2.pins.forEach((p2) => {
      const art = artVon[p2.leiste] || "buchse";
      const m = new pd({ color: 2764339, emissive: 0, roughness: 0.5 });
      let mesh;
      if (art === "stift") {
        m.metalness = 0.8;
        m.roughness = 0.3;
        mesh = new Bs(new ks(0.64 * S2, 2.4 * S2, 0.64 * S2), m);
        mesh.position.copy(welt(p2.x, p2.y, 2.4));
        p2.oben = welt(p2.x, p2.y, 3.7);
      } else if (art === "kastell") {
        m.metalness = 0.6;
        mesh = new Bs(new ks(1.5 * S2, 0.12 * S2, 1.5 * S2), m);
        mesh.position.copy(welt(p2.x, p2.y, 0.06));
        p2.oben = welt(p2.x, p2.y, 0.2);
      } else if (p2.klein) {
        mesh = new Bs(new ks(0.6 * S2, 0.3 * S2, 0.6 * S2), m);
        mesh.position.copy(welt(p2.x, p2.y, 1.75));
        p2.oben = welt(p2.x, p2.y, 1.95);
      } else {
        mesh = new Bs(new ks(1.5 * S2, 0.3 * S2, 1.5 * S2), m);
        mesh.position.copy(welt(p2.x, p2.y, HOEHE_LEISTE + 0.05));
        p2.oben = welt(p2.x, p2.y, HOEHE_LEISTE + 0.3);
      }
      p2.art = art;
      mesh.userData.pin = p2;
      boardGruppe.add(mesh);
      pickbar.push(mesh);
      p2.mesh = mesh;
      p2.mat = m;
    });
  }
  var saeuleMat = new es({ color: 16725064, transparent: true, opacity: 0.55, blending: g, depthWrite: false });
  var saeule = new Bs(new pu(0.035, 0.09, 1.2, 20, 1, true), saeuleMat);
  szene.add(saeule);
  var padMarker = new Bs(new ks(0.9 * S2, 0.5 * S2, 0.9 * S2), new es({ color: 16725064, depthTest: false, transparent: true }));
  padMarker.renderOrder = 5;
  szene.add(padMarker);
  var verbindungen = [];
  function verbindungenLeeren() {
    verbindungen.forEach((v) => szene.remove(v));
    verbindungen.length = 0;
  }
  function chipPunkt(p2) {
    const [x, y2] = p2.chipPos;
    if (p2.chipUnten) return welt(x, y2, -PCB - 0.4);
    const mcu = B2.parts.find((t2) => t2.ref === B2.mcu.ref);
    if (mcu && mcu.art === "dil") return welt(x, y2 + (y2 > (mcu.bb[1] + mcu.bb[3]) / 2 ? -0.9 : 0.9), 4.8);
    return welt(x, y2, 0.4);
  }
  function verbindung(p2, farbe) {
    if (!p2.chipPos) return;
    const a = p2.oben.clone(), b = chipPunkt(p2);
    const mitte = a.clone().add(b).multiplyScalar(0.5);
    mitte.y = Math.max(a.y, b.y) + 0.6 + a.distanceTo(b) * 0.22;
    const kurve = new su(a, mitte, b);
    const linie = new bh(
      new Es().setFromPoints(kurve.getPoints(48)),
      new fh({ color: farbe, transparent: true, opacity: 0.85, depthTest: !p2.chipUnten })
    );
    linie.renderOrder = 4;
    szene.add(linie);
    verbindungen.push(linie);
  }
  function alleFarben() {
    if (!B2) return;
    const akzent = C2(css("--akzent") || "#ff3448");
    saeuleMat.color.copy(akzent);
    padMarker.material.color.copy(akzent);
    B2.pins.forEach((p2) => {
      const m = p2.mat, gold = p2.art === "stift" || p2.art === "kastell";
      let farbe = gold ? C2(14267226) : C2(2764339), leucht = C2(0), stark = 0;
      if (p2.typ === "power" && !gold) farbe = C2(3817286);
      if (p2.port && istAusgang(p2) && pegel(p2.port, p2.bit) === 1) {
        leucht = C2(4063130);
        stark = 0.9;
      }
      if (filter) {
        if (p2.f.includes(filter)) {
          leucht = C2(FAEHIGKEITEN[filter].farbe);
          stark = 1.2;
          farbe = C2(FAEHIGKEITEN[filter].farbe);
        } else {
          farbe = C2(1382170);
          stark = 0;
        }
      }
      if (bus && B2.busse[bus].pins.includes(p2.key)) {
        const f = C2(FAEHIGKEITEN[bus].farbe);
        farbe = f.clone();
        leucht = f;
        stark = 1.1;
        if (abspielen && pegelBus[p2.key] !== void 0) {
          if (pegelBus[p2.key]) {
            farbe = C2(16777215);
            stark = 3;
          } else {
            farbe = C2(1053205);
            stark = 0.08;
          }
        }
      }
      if (p2 === gewaehlt) {
        farbe = akzent.clone();
        leucht = akzent;
        stark = 1.6;
      }
      if (p2 === hoverPin && p2 !== gewaehlt) {
        stark = Math.max(stark, 0.6);
        if (!leucht.getHex()) leucht = C2(8491942);
      }
      m.color.copy(farbe);
      m.emissive.copy(leucht);
      m.emissiveIntensity = stark;
    });
    const lp2 = B2.leds.ledPin && pinNachKey[B2.leds.ledPin];
    if (lp2) ledSetzen("L", istAusgang(lp2) && pegel(lp2.port, lp2.bit) === 1);
  }
  function verbindungenAufbauen() {
    verbindungenLeeren();
    if (bus) B2.busse[bus].pins.forEach((k2) => {
      const p2 = pinNachKey[k2];
      if (p2 && !p2.icsp) verbindung(p2, FAEHIGKEITEN[bus].farbe);
    });
    if (gewaehlt && gewaehlt.chipPos) {
      verbindung(gewaehlt, css("--akzent") || "#ff3448");
      padMarker.visible = true;
      padMarker.position.copy(chipPunkt(gewaehlt));
    } else padMarker.visible = false;
  }
  var etiketten = $("#etiketten");
  var etikettListe = [];
  function etikettenAufbauen() {
    etiketten.innerHTML = "";
    etikettListe = [];
    const neu = (text, pos, klasse, farbe) => {
      const d2 = document.createElement("div");
      d2.className = "etikett " + (klasse || "");
      d2.textContent = text;
      if (farbe) d2.style.setProperty("--c", farbe);
      etiketten.appendChild(d2);
      etikettListe.push({ d: d2, pos });
    };
    if (bus) {
      const b = B2.busse[bus];
      b.pins.filter((k2) => pinNachKey[k2] && !pinNachKey[k2].icsp).forEach((k2, i) => {
        const p2 = pinNachKey[k2];
        if (p2 !== gewaehlt) neu(`${p2.id}: ${b.rollen[k2] || ""}`, p2.oben.clone().add(new Ci(0, 0.1 + i % 2 * 0.5, 0)), "rolle", FAEHIGKEITEN[bus].farbe);
      });
    }
    if (!gewaehlt) return;
    neu(pinLabel(gewaehlt), gewaehlt.oben.clone().add(new Ci(0, 1.3, 0)));
    if (gewaehlt.chip) neu(`${B2.mcu.name} · Pin ${gewaehlt.chip}${gewaehlt.chipUnten ? " (Unterseite)" : ""}`, chipPunkt(gewaehlt), "chipbein");
  }
  function etikettenSetzen() {
    const w2 = szeneEl.clientWidth, h = szeneEl.clientHeight;
    etikettListe.forEach(({ d: d2, pos }) => {
      const v = pos.clone().project(kamera);
      d2.style.left = (v.x + 1) / 2 * w2 + "px";
      d2.style.top = (1 - v.y) / 2 * h + "px";
      d2.style.display = v.z < 1 ? "" : "none";
    });
  }
  var strahl = new pm();
  var maus = new Jn();
  var druck = null;
  function treffer(e2) {
    const r = renderer.domElement.getBoundingClientRect();
    maus.set((e2.clientX - r.left) / r.width * 2 - 1, -((e2.clientY - r.top) / r.height) * 2 + 1);
    strahl.setFromCamera(maus, kamera);
    const t2 = strahl.intersectObjects(pickbar)[0];
    const tb = strahl.intersectObjects(bauteile)[0];
    if (t2 && (!tb || t2.distance <= tb.distance + 0.05)) return t2.object.userData.pin;
    let best = null, bestD = 0.012 * (r.width > 900 ? 0.25 : 0.6);
    if (!tb) B2.pins.forEach((p2) => {
      const v = p2.oben.clone().project(kamera);
      const d2 = (v.x - maus.x) ** 2 + (v.y - maus.y) ** 2;
      if (d2 < bestD) {
        bestD = d2;
        best = p2;
      }
    });
    return best;
  }
  var tooltip = $("#tooltip");
  renderer.domElement.addEventListener("pointermove", (e2) => {
    if (!B2) return;
    const p2 = treffer(e2);
    if (p2 !== hoverPin) {
      hoverPin = p2;
      alleFarben();
    }
    const bt = p2 ? null : (strahl.intersectObjects(bauteile)[0] || {}).object;
    renderer.domElement.style.cursor = p2 || bt ? "pointer" : "";
    if (p2 || bt) {
      const r = szeneEl.getBoundingClientRect();
      tooltip.hidden = false;
      tooltip.classList.toggle("bauteil", !p2);
      tooltip.innerHTML = p2 ? `<b>${pinLabel(p2)}</b> ${p2.alt}` : `<b>${bt.userData.bauteil.titel}</b><span>${bt.userData.bauteil.text}</span>`;
      const x = e2.clientX - r.left + 14, y2 = e2.clientY - r.top + 14;
      tooltip.style.left = Math.min(x, r.width - tooltip.offsetWidth - 8) + "px";
      tooltip.style.top = (y2 + tooltip.offsetHeight > r.height - 8 ? e2.clientY - r.top - tooltip.offsetHeight - 10 : y2) + "px";
    } else tooltip.hidden = true;
  });
  renderer.domElement.addEventListener("pointerleave", () => {
    tooltip.hidden = true;
    hoverPin = null;
    alleFarben();
  });
  renderer.domElement.addEventListener("pointerdown", (e2) => {
    druck = [e2.clientX, e2.clientY];
  });
  renderer.domElement.addEventListener("pointerup", (e2) => {
    if (!druck || Math.hypot(e2.clientX - druck[0], e2.clientY - druck[1]) > 5) return;
    const p2 = treffer(e2);
    if (p2) {
      waehlen(p2);
      return;
    }
    const bt = (strahl.intersectObjects(bauteile)[0] || {}).object;
    if (bt) bauteilZeigen(bt.userData.bauteil);
  });
  function bauteilZeigen(b) {
    $("#feldBauteil").hidden = false;
    $("#bauteilInfo").innerHTML = `<div class="pinkopf"><span class="pinname" style="font-size:20px">${b.titel}</span></div><p class="infotext">${b.text}</p>`;
    $("#sysline").textContent = `> BAUTEIL: ${b.titel}`;
    document.querySelector("aside").scrollTo({ top: 0, behavior: "smooth" });
  }
  var hervor = (code) => code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/(\/\/.*)$/gm, '<span class="k">$1</span>').replace(/\b(0x[0-9A-Fa-f]+|0b[01]+)\b/g, '<span class="n">$1</span>');
  function renderBoard() {
    const m = B2.mcu;
    const referenz = befehlsreferenz(B2.id);
    $("#assemblerInfo").innerHTML = referenz ? `<a href="${referenz.url}" target="_blank" rel="noopener noreferrer">${referenz.titel} ↗</a>` : "Keine Befehlsreferenz hinterlegt.";
    const zeilen = [
      ["Controller", `${m.name} · ${ARCH[m.arch].name}`],
      ["Takt", m.takt],
      ["Flash · RAM", `${m.flash} · ${m.ram}`],
      ["Logikpegel", m.spannung],
      ["ADC", `bis ${m.adcBits} Bit, Referenz ${String(m.adcRef).replace(".", ",")} V`]
    ];
    if (m.mpu) zeilen.splice(1, 0, ["Zweiter Prozessor", m.mpu]);
    zeilen.push(["Aus den CAD-Daten", `${B2.pins.filter((p2) => p2.typ === "io" && !p2.icsp).length} Pins · ${B2.parts.length} Bauteile`]);
    $("#boardInfo").innerHTML = `<div class="pinkopf"><span class="pinname" style="font-size:22px">${B2.titel}</span></div>
    <dl class="daten">${zeilen.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>`;
  }
  function waehlen(p2) {
    gewaehlt = p2;
    $("#feldBauteil").hidden = true;
    $("#sysline").textContent = `> PIN: ${pinLabel(p2)} · ${p2.alt}`;
    renderPin();
    renderRegister();
    renderTesten();
    renderListe();
    alleFarben();
    verbindungenAufbauen();
    etikettenAufbauen();
  }
  function renderPin() {
    const p2 = gewaehlt;
    const faehig = Object.entries(FAEHIGKEITEN).filter(([k2]) => k2 !== "power").map(([k2, v]) => `<span class="${p2.f.includes(k2) ? "ja" : ""}" style="--c:${v.farbe}" title="${v.text}">${v.name}</span>`).join("");
    const zeilen = [];
    if (p2.arduino !== void 0 && p2.arduino !== null) zeilen.push(["Arduino-Nummer", p2.arduino + (p2.adc !== void 0 ? ` (A${p2.adc})` : "")]);
    if (p2.port) zeilen.push(["Port · Bit", `${arch.pinName(p2.port, p2.bit)}  (Port ${p2.port}, Bit ${p2.bit})`]);
    if (p2.chip) zeilen.push([`Pin am ${B2.mcu.name}`, `${p2.chip}${p2.chipUnten ? " · Controller auf der Unterseite" : ""}`]);
    if (p2.adc !== void 0) zeilen.push(["ADC", `${p2.adcName ? p2.adcName + " · " : ""}bis ${B2.mcu.adcBits} Bit`]);
    if (p2.timer) zeilen.push(["PWM", `${p2.timer}${p2.hz ? ` · ca. ${p2.hz} Hz` : ""}`]);
    if (p2.irq) zeilen.push(["Ext. Interrupt", p2.irq]);
    if (p2.pcint) zeilen.push(["Pin-Change-Int.", p2.pcint]);
    if (p2.kopie) zeilen.push(["Gleicher Anschluss", p2.kopie]);
    if (p2.typ === "io" && !p2.icsp) zeilen.push(["Belastbarkeit", B2.mcu.strom]);
    $("#pinInfo").innerHTML = `
    <div class="pinkopf"><span class="pinname">${pinLabel(p2)}</span><span class="pinalt">${p2.alt}</span></div>
    ${p2.typ === "io" ? `<div class="faehig">${faehig}</div>` : `<div class="faehig"><span class="ja" style="--c:${FAEHIGKEITEN.power.farbe};grid-column:1/5">Versorgung · nicht programmierbar</span></div>`}
    <dl class="daten">${zeilen.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>
    <p class="infotext">${p2.info}</p>${pinQuellenAnzeige(p2)}`;
  }
  var hexN = (v, n2) => "0x" + (v >>> 0).toString(16).toUpperCase().padStart(n2, "0");
  var binN = (v, n2) => (v >>> 0).toString(2).padStart(n2, "0");
  var nutzbar = (port, bit) => {
    const n2 = (B2.ports[port] || [])[bit];
    return !!n2 && /^(D|A|SDA|SCL|QW|MISO|MOSI|SCK)/.test(n2);
  };
  function registerWert(port, rolle) {
    let v = 0;
    const st = B2.mcu.arch === "stm32";
    for (let b = 0; b < arch.breite; b++) {
      const z2 = zst(port, b);
      if (rolle === "dir") v += (st ? z2.dir : z2.dir & 1) * (st ? 4 ** b : 2 ** b);
      if (rolle === "out") v += (z2.out ? 1 : 0) * 2 ** b;
      if (rolle === "pull") v += (z2.pull ? 1 : 0) * (st ? 4 ** b : 2 ** b);
      if (rolle === "in") v += (pegel(port, b) === 1 ? 1 : 0) * 2 ** b;
    }
    return v;
  }
  function codeFuer(p2) {
    const pr2 = p2.port, b = p2.bit, z2 = zst(pr2, b);
    const n2 = p2.adc !== void 0 ? "A" + p2.adc : p2.arduino ?? pinNachKey[p2.kopie]?.arduino ?? arch.pinName(pr2, b);
    const aus = z2.dir === 1, hoch = z2.out, pull = B2.mcu.arch === "avr" ? !aus && z2.out : z2.pull;
    if (B2.mcu.arch === "avr") {
      const r = registerWert;
      return [
        aus ? `DDR${pr2} |=  (1 << DD${pr2}${b});   // pinMode(${n2}, OUTPUT)` : `DDR${pr2} &= ~(1 << DD${pr2}${b});   // pinMode(${n2}, ${hoch ? "INPUT_PULLUP" : "INPUT"})`,
        aus ? hoch ? `PORT${pr2} |=  (1 << PORT${pr2}${b}); // digitalWrite(${n2}, HIGH)` : `PORT${pr2} &= ~(1 << PORT${pr2}${b}); // digitalWrite(${n2}, LOW)` : hoch ? `PORT${pr2} |=  (1 << PORT${pr2}${b}); // Pull-up an` : `PORT${pr2} &= ~(1 << PORT${pr2}${b}); // Pull-up aus`,
        `bool wert = PIN${pr2} & (1 << PIN${pr2}${b}); // digitalRead(${n2})`,
        ``,
        `// ganzes Register auf einmal:`,
        `DDR${pr2}  = 0b${binN(r(pr2, "dir"), 8)};  // ${hexN(r(pr2, "dir"), 2)}`,
        `PORT${pr2} = 0b${binN(r(pr2, "out"), 8)};  // ${hexN(r(pr2, "out"), 2)}`
      ].join("\n");
    }
    if (B2.mcu.arch === "ra") {
      return [
        aus ? `R_PORT${pr2}->PDR |=  (1 << ${b});   // pinMode(${n2}, OUTPUT)` : `R_PORT${pr2}->PDR &= ~(1 << ${b});   // pinMode(${n2}, INPUT)`,
        hoch ? `R_PORT${pr2}->PODR |=  (1 << ${b});  // ${aus ? `digitalWrite(${n2}, HIGH)` : "wirkt erst als Ausgang"}` : `R_PORT${pr2}->PODR &= ~(1 << ${b});  // ${aus ? `digitalWrite(${n2}, LOW)` : "wirkt erst als Ausgang"}`,
        `R_PFS->PORT[${pr2}].PIN[${b}].PmnPFS_b.PCR = ${pull ? 1 : 0}; // Pull-up ${pull ? "an (INPUT_PULLUP)" : "aus"}`,
        `bool wert = R_PORT${pr2}->PIDR & (1 << ${b}); // digitalRead(${n2})`,
        ``,
        `// ganzes Register auf einmal:`,
        `R_PORT${pr2}->PDR  = ${hexN(registerWert(pr2, "dir"), 4)};`,
        `R_PORT${pr2}->PODR = ${hexN(registerWert(pr2, "out"), 4)};`
      ].join("\n");
    }
    const s = 2 * b;
    return [
      `RCC->AHB2ENR1 |= RCC_AHB2ENR1_GPIO${pr2}EN;  // Takt für GPIO${pr2} an`,
      z2.dir === 1 ? `GPIO${pr2}->MODER = (GPIO${pr2}->MODER & ~(3U << ${s})) | (1U << ${s}); // Ausgang` : z2.dir === 3 ? `// MODER-Feld = 11: Analogmodus (Zustand nach Reset)` : `GPIO${pr2}->MODER &= ~(3U << ${s});   // Eingang = pinMode(${n2}, INPUT)`,
      hoch ? `GPIO${pr2}->BSRR = (1U << ${b});        // HIGH (setzt ODR-Bit ${b})` : `GPIO${pr2}->BSRR = (1U << (${b} + 16)); // LOW (löscht ODR-Bit ${b})`,
      pull ? `GPIO${pr2}->PUPDR = (GPIO${pr2}->PUPDR & ~(3U << ${s})) | (1U << ${s}); // Pull-up` : `GPIO${pr2}->PUPDR &= ~(3U << ${s});   // kein Pull-Widerstand`,
      `bool wert = (GPIO${pr2}->IDR >> ${b}) & 1U;  // digitalRead(${n2})`,
      ``,
      `GPIO${pr2}->MODER = ${hexN(registerWert(pr2, "dir"), 8)};`,
      `GPIO${pr2}->ODR   = ${hexN(registerWert(pr2, "out"), 4)};`
    ].join("\n");
  }
  function renderRegister() {
    const p2 = gewaehlt, el2 = $("#regInfo");
    if (!p2.port || p2.typ !== "io") {
      el2.innerHTML = `<div class="klein">Dieser Anschluss ist ein Versorgungs-, Referenz- oder Steuerpin. Er hat kein Port-Register.</div>`;
      return;
    }
    const pr2 = p2.port, br2 = arch.breite, A2 = B2.mcu.arch;
    const bits = [...Array(br2).keys()].reverse();
    const namen = B2.ports[pr2] || [];
    const kopf = `<span></span>` + bits.map((b) => `<span class="bitkopf ${b === p2.bit ? "sel" : ""}"><b>${namen[b] && namen[b] !== "–" ? namen[b] : "·"}</b>${b}</span>`).join("");
    const zelle = (rolle, b) => {
      const ok = nutzbar(pr2, b), z3 = zst(pr2, b);
      let v;
      if (rolle === "dir") v = A2 === "stm32" ? ["00", "01", "10", "11"][z3.dir] : z3.dir & 1;
      if (rolle === "out") v = z3.out;
      if (rolle === "pull") v = A2 === "stm32" ? z3.pull ? "01" : "00" : z3.pull;
      if (rolle === "in") {
        const l = pegel(pr2, b);
        v = ok && l === null ? "?" : l === 1 ? 1 : 0;
      }
      const eins = v === 1 || v === "01" || v === "11";
      const kl3 = ["bit", eins ? "eins" : "", v === "?" ? "frei" : "", b === p2.bit ? "sel" : "", !ok ? "aus" : "", ok && rolle !== "in" ? "klickbar" : "", String(v).length > 1 ? "zwei" : ""].join(" ");
      return `<span class="${kl3}" data-rolle="${rolle}" data-bit="${b}" title="${namen[b] || "–"}">${v}</span>`;
    };
    const adr = (rolle) => A2 === "avr" && B2.adressen?.[pr2] ? B2.adressen[pr2][["in", "dir", "out"].indexOf(rolle)] || "" : "";
    const regs = arch.regs.map((r) => `
    <div class="reg r${br2}"><span class="rname">${r.name(pr2)}<small>${adr(r.rolle)}</small></span>${bits.map((b) => zelle(r.rolle, b)).join("")}</div>
    <div class="regwert">${r.hilfe}</div>`).join("");
    const z2 = zst(pr2, p2.bit), aus = z2.dir === 1, lv = pegel(pr2, p2.bit), vcc = A2 === "stm32" ? "3,3" : "5";
    let zustandText, kl2;
    if (aus) {
      zustandText = z2.out ? `Ausgang · HIGH → ${vcc} V am Pin` : `Ausgang · LOW → 0 V am Pin`;
      kl2 = z2.out ? "high" : "low";
    } else if (z2.dir === 3) {
      zustandText = "Analogmodus (nach Reset) · digital abgeschaltet";
      kl2 = "low";
    } else if (lv === null) {
      zustandText = "Eingang · offen: Pegel schwebt (zufällig 0 oder 1)";
      kl2 = "frei";
    } else {
      const pull = A2 === "avr" ? z2.out : z2.pull;
      zustandText = `Eingang${pull ? " mit Pull-up" : ""} · liest ${lv ? "HIGH (1)" : "LOW (0)"}`;
      kl2 = lv ? "high" : "low";
    }
    el2.innerHTML = `
    <div class="klein">${arch.portText(pr2)} ${p2.id} ist <b style="color:var(--akzent)">Bit ${p2.bit}</b>. Bits anklicken.</div>
    <div class="regscroll"><div class="reg r${br2}" style="margin-top:.5rem">${kopf}</div>${regs}</div>
    ${!aus ? `<label>Was hängt von außen an ${p2.id}?</label>
      <div class="seg" id="aussenSeg"><button data-a="">nichts (offen)</button><button data-a="0">Taster nach GND</button><button data-a="1">${vcc} V angelegt</button></div>` : ""}
    <div class="zustand ${kl2}">${p2.id}: ${zustandText}</div>
    <pre class="code">${hervor(codeFuer(p2))}</pre>`;
    el2.querySelectorAll(".bit.klickbar").forEach((s) => s.addEventListener("click", () => {
      const b = +s.dataset.bit, zz = zst(pr2, b);
      if (s.dataset.rolle === "dir") zz.dir = zz.dir === 1 ? 0 : 1;
      if (s.dataset.rolle === "out") zz.out ^= 1;
      if (s.dataset.rolle === "pull") zz.pull ^= 1;
      registerGeaendert();
    }));
    const seg = el2.querySelector("#aussenSeg");
    if (seg) {
      const a = aussen[pr2 + "_" + p2.bit];
      seg.querySelectorAll("button").forEach((b) => {
        if (String(a ?? "") === b.dataset.a) b.classList.add("an");
        b.addEventListener("click", () => {
          if (zst(pr2, p2.bit).dir === 3) zst(pr2, p2.bit).dir = 0;
          const alt = pegel(pr2, p2.bit);
          if (b.dataset.a === "") delete aussen[pr2 + "_" + p2.bit];
          else aussen[pr2 + "_" + p2.bit] = +b.dataset.a;
          flanke(p2, alt, pegel(pr2, p2.bit));
          registerGeaendert();
        });
      });
    }
  }
  function registerGeaendert() {
    renderRegister();
    renderTesten();
    alleFarben();
  }
  function flanke(p2, alt, neu) {
    if (!p2.irq) return;
    const a = alt ?? 1, n2 = neu ?? 1, m = intDemo.modus;
    if (m === "RISING" && a === 0 && n2 === 1 || m === "FALLING" && a === 1 && n2 === 0 || m === "CHANGE" && a !== n2 || m === "LOW" && n2 === 0) intDemo.zaehler++;
  }
  function pwmSvg(wert, hz, vmax) {
    const w2 = 380, h = 74, per = 3, pw = (w2 - 40) / per, duty = wert / 255;
    let d2 = `M 30 ${h - 14}`;
    for (let i = 0; i < per; i++) {
      const x0 = 30 + i * pw, x1 = x0 + pw * duty;
      if (duty > 0) d2 += ` L ${x0} 12 L ${x1} 12`;
      d2 += ` L ${x1} ${h - 14} L ${x0 + pw} ${h - 14}`;
    }
    const mittel = h - 14 - (h - 26) * duty;
    return `<svg class="diagramm" viewBox="0 0 ${w2} ${h}" font-family="JetBrains Mono, monospace">
    <text x="4" y="16" fill="var(--muted)" font-size="10">${String(vmax).replace(".", ",")} V</text>
    <text x="4" y="${h - 11}" fill="var(--muted)" font-size="10">0 V</text>
    <line x1="30" x2="${w2 - 10}" y1="${mittel}" y2="${mittel}" stroke="var(--amber)" stroke-dasharray="4 3" stroke-width="1"/>
    <path d="${d2}" fill="none" stroke="var(--akzent)" stroke-width="2"/>
    <text x="${w2 - 12}" y="${mittel - 4}" text-anchor="end" fill="var(--amber)" font-size="10">Mittelwert ${(duty * vmax).toFixed(2)} V</text>
    ${hz ? `<text x="30" y="${h - 2}" fill="var(--muted)" font-size="10">Periode ${(1e3 / hz).toFixed(2)} ms · ${hz} Hz</text>` : ""}
  </svg>`;
  }
  function renderTesten() {
    const p2 = gewaehlt, feld = $("#feldTesten"), el2 = $("#testen");
    const teile = [], vref = B2.mcu.adcRef, A2 = B2.mcu.arch;
    if (p2.typ === "io" && !p2.icsp && p2.f.includes("analog")) {
      adcVolt = Math.min(adcVolt, vref);
      const wert = Math.min(1023, Math.floor(adcVolt * 1024 / vref));
      const w14 = Math.min(16383, Math.floor(adcVolt * 16384 / vref));
      teile.push(`<h3>Analog lesen – A${p2.adc}</h3>
      <label for="adcR">Spannung am Pin: <b style="color:var(--amber)">${adcVolt.toFixed(2)} V</b></label>
      <input id="adcR" type="range" min="0" max="${vref}" step="0.01" value="${adcVolt}">
      <div class="zeile" style="margin-top:.2rem"><span class="gross">${wert}</span><span class="klein">= analogRead(A${p2.adc}) mit 10 Bit<br>0b${wert.toString(2).padStart(10, "0")}</span></div>
      ${B2.mcu.adcBits > 10 ? `<div class="klein" style="margin-top:.2rem">Mit <code>analogReadResolution(14);</code> liefert derselbe Pin <b>${w14}</b> (0 … 16383).</div>` : ""}
      ${A2 === "avr" ? `<pre class="code">${hervor(`ADMUX = (1 << REFS0) | ${p2.adc & 7};    // AVcc als Referenz, Kanal ${p2.adc}${p2.adc > 7 ? "\nADCSRB |= (1 << MUX5);          // Kanäle 8 … 15" : ""}
ADCSRA |= (1 << ADSC);          // Wandlung starten
while (ADCSRA & (1 << ADSC));   // warten (ca. 100 µs)
int wert = ADC;                 // ${wert}  -> ${adcVolt.toFixed(2)} V`)}</pre>` : ""}
      <div class="klein" style="margin-top:.3rem">Formel: Wert = U · 1024 / ${String(vref).replace(".", ",")} V – eine Stufe sind ca. ${(vref / 1024 * 1e3).toFixed(1).replace(".", ",")} mV.</div>`);
    }
    if (p2.f.includes("pwm")) {
      const oc = p2.alt.match(/OC(\d)([ABC])/) || (p2.timer || "").match(/OC(\d)([ABC])/);
      teile.push(`<h3>PWM – ${p2.timer}</h3>
      <label for="pwmR">analogWrite(${p2.arduino}, <b style="color:var(--akzent)">${pwmWert}</b>) · Tastgrad ${(pwmWert / 2.55).toFixed(0)} %</label>
      <input id="pwmR" type="range" min="0" max="255" step="1" value="${pwmWert}">
      ${pwmSvg(pwmWert, p2.hz, A2 === "stm32" ? 3.3 : 5)}
      <pre class="code">${hervor(`pinMode(${p2.arduino}, OUTPUT);
analogWrite(${p2.arduino}, ${pwmWert});${A2 === "avr" && oc ? `   // schreibt intern OCR${oc[1]}${oc[2]} = ${pwmWert}` : `   // Timer ${p2.timer}`}`)}</pre>
      <div class="klein" style="margin-top:.3rem">Der Timer zählt im Kreis. Solange der Zählerstand unter dem Vergleichswert liegt, ist der Pin HIGH.</div>`);
    }
    if (p2.irq && p2.f.includes("int") && !p2.icsp && p2.arduino !== void 0) {
      teile.push(`<h3>Externer Interrupt – ${p2.irq}</h3>
      <div class="seg" id="intSeg">${["RISING", "FALLING", "CHANGE", "LOW"].map((m) => `<button data-m="${m}" class="${m === intDemo.modus ? "an" : ""}">${m}</button>`).join("")}</div>
      <div class="zeile"><button id="tasterBtn" class="haupt">Taster drücken</button><button id="tasterLos">loslassen</button>
        <span class="klein">ISR-Aufrufe: <b class="gross" style="font-size:18px">${intDemo.zaehler}</b></span></div>
      <div class="klein" style="margin-top:.3rem">Taster nach GND, Pin mit Pull-up: Drücken = fallende Flanke, Loslassen = steigende Flanke.</div>
      <pre class="code">${hervor(`volatile int zaehler = 0;

void isr() { zaehler++; }        // so kurz wie möglich!

void setup() {
  pinMode(${p2.arduino}, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(${p2.arduino}), isr, ${intDemo.modus});
}

// intern: ${p2.intern || p2.irq}`)}</pre>`);
    }
    if (p2.typ === "io" && !p2.icsp && !p2.f.includes("int") && A2 === "avr" && p2.pcint) {
      teile.push(`<h3>Pin-Change-Interrupt</h3><div class="klein">Auch ${p2.id} kann einen Interrupt auslösen (${p2.pcint.split(" ")[0]}) – aber nur „irgendeine Änderung“ und
      gemeinsam für mehrere Pins. Ausgewertet wird er in einer ISR(PCINTx_vect), z. B. mit der Bibliothek <i>PinChangeInterrupt</i>.</div>`);
    }
    feld.hidden = !teile.length;
    el2.innerHTML = teile.join("");
    const adcR = el2.querySelector("#adcR");
    if (adcR) adcR.addEventListener("input", (e2) => {
      adcVolt = +e2.target.value;
      renderTesten();
      el2.querySelector("#adcR").focus();
    });
    const pwmR = el2.querySelector("#pwmR");
    if (pwmR) pwmR.addEventListener("input", (e2) => {
      pwmWert = +e2.target.value;
      renderTesten();
      el2.querySelector("#pwmR").focus();
    });
    el2.querySelectorAll("#intSeg button").forEach((b) => b.addEventListener("click", () => {
      intDemo.modus = b.dataset.m;
      intDemo.zaehler = 0;
      renderTesten();
    }));
    const druecken = (an) => {
      const z2 = zst(p2.port, p2.bit);
      z2.dir = 0;
      if (A2 === "avr") z2.out = 1;
      else z2.pull = 1;
      const alt = pegel(p2.port, p2.bit);
      if (an) aussen[p2.port + "_" + p2.bit] = 0;
      else delete aussen[p2.port + "_" + p2.bit];
      flanke(p2, alt, pegel(p2.port, p2.bit));
      registerGeaendert();
    };
    const t1 = el2.querySelector("#tasterBtn");
    if (t1) t1.addEventListener("click", () => druecken(true));
    const t2 = el2.querySelector("#tasterLos");
    if (t2) t2.addEventListener("click", () => druecken(false));
  }
  var busEingabe = { uart: "A", i2c: "A", i2cAdr: "0x27", spi: "A", spiAntwort: "0x5A" };
  function byteAus(s) {
    s = String(s).trim();
    if (/^0x[0-9a-f]{1,2}$/i.test(s)) return parseInt(s, 16);
    if (/^\d{1,3}$/.test(s) && +s < 256 && s.length > 1) return +s;
    return s.length ? s.charCodeAt(0) & 255 : 0;
  }
  var bitsVon = (v, n2, msb) => {
    const a = [];
    for (let i = 0; i < n2; i++) a.push(v >> (msb ? n2 - 1 - i : i) & 1);
    return a;
  };
  var hex2 = (v) => hexN(v, 2);
  var bin8 = (v) => binN(v, 8);
  var pinName = (keys) => {
    const p2 = pinNachKey[keys[0]];
    return p2 ? p2.id : keys[0];
  };
  function busSlots() {
    const s = [], bb = B2.busse[bus];
    if (bus === "uart") {
      const v2 = byteAus(busEingabe.uart);
      const add = (label, typ, b, wert) => s.push({ label, typ, wert, sig: { TX: [b, b, b, b], RX: [1, 1, 1, 1] } });
      add("", "ruhe", 1, "");
      add("Start", "start", 0, "0");
      bitsVon(v2, 8, false).forEach((b, i) => add("b" + i, "daten", b, String(b)));
      add("Stopp", "stopp", 1, "1");
      add("", "ruhe", 1, "");
      return { slots: s, signale: [["TX", `TX (${pinName(bb.tx)})`, bb.tx], ["RX", `RX (${pinName(bb.rx)})`, bb.rx]], v: v2 };
    }
    if (bus === "i2c") {
      const a = byteAus(busEingabe.i2cAdr) & 127, v2 = byteAus(busEingabe.i2c);
      const bit = (label, typ, b) => s.push({ label, typ, wert: String(b), sig: { SDA: [b, b, b, b], SCL: [0, 1, 1, 0] } });
      s.push({ label: "", typ: "ruhe", wert: "", sig: { SDA: [1, 1, 1, 1], SCL: [1, 1, 1, 1] } });
      s.push({ label: "S", typ: "start", wert: "", sig: { SDA: [1, 1, 0, 0], SCL: [1, 1, 1, 0] } });
      bitsVon(a, 7, true).forEach((b, i) => bit("A" + (6 - i), "adresse", b));
      bit("W", "rw", 0);
      bit("ACK", "ack", 0);
      bitsVon(v2, 8, true).forEach((b, i) => bit("D" + (7 - i), "daten", b));
      bit("ACK", "ack", 0);
      s.push({ label: "P", typ: "stopp", wert: "", sig: { SDA: [0, 0, 1, 1], SCL: [0, 1, 1, 1] } });
      return { slots: s, signale: [["SDA", `SDA (${pinName(bb.sda)})`, bb.sda], ["SCL", `SCL (${pinName(bb.scl)})`, bb.scl]], v: v2, a };
    }
    const v = byteAus(busEingabe.spi), m = byteAus(busEingabe.spiAntwort);
    s.push({ label: "", typ: "ruhe", wert: "", sig: { SS: [1, 1, 1, 0], SCK: [0, 0, 0, 0], MOSI: [1, 1, 1, 1], MISO: [1, 1, 1, 1] } });
    const mo2 = bitsVon(v, 8, true), mi2 = bitsVon(m, 8, true);
    for (let i = 0; i < 8; i++) s.push({
      label: "b" + (7 - i),
      typ: "daten",
      wert: `${mo2[i]}/${mi2[i]}`,
      sig: { SS: [0, 0, 0, 0], SCK: [0, 0, 1, 1], MOSI: Array(4).fill(mo2[i]), MISO: Array(4).fill(mi2[i]) }
    });
    s.push({ label: "", typ: "ruhe", wert: "", sig: { SS: [0, 1, 1, 1], SCK: [0, 0, 0, 0], MOSI: [1, 1, 1, 1], MISO: [1, 1, 1, 1] } });
    return { slots: s, signale: [["SS", `SS (${pinName(bb.ss)})`, bb.ss], ["SCK", `SCK (${pinName(bb.sck)})`, bb.sck], ["MOSI", `MOSI (${pinName(bb.mosi)})`, bb.mosi], ["MISO", `MISO (${pinName(bb.miso)})`, bb.miso]], v, m };
  }
  var TYPFARBE = { start: "var(--akzent)", stopp: "var(--akzent)", adresse: "#38c6ff", rw: "var(--amber)", ack: "var(--green)", daten: "var(--text)", ruhe: "transparent" };
  function diagrammSvg(daten) {
    const { slots, signale } = daten;
    const L2 = 78, W2 = 400, sw = (W2 - L2 - 6) / slots.length, hs = 34, top = 30;
    const H2 = top + signale.length * hs + 6;
    let o = `<svg class="diagramm" id="busSvg" viewBox="0 0 ${W2} ${H2}" font-family="JetBrains Mono, monospace">`;
    slots.forEach((sl2, i) => {
      const x = L2 + i * sw;
      if (sl2.typ !== "ruhe") o += `<rect x="${x + 0.5}" y="2" width="${sw - 1}" height="${H2 - 4}" rx="2" fill="${TYPFARBE[sl2.typ]}" opacity=".08"/>`;
      o += `<text x="${x + sw / 2}" y="12" text-anchor="middle" font-size="${sl2.label.length > 3 ? 6.5 : 8}" fill="${TYPFARBE[sl2.typ] === "transparent" ? "var(--muted)" : TYPFARBE[sl2.typ]}">${sl2.label}</text>`;
      o += `<text x="${x + sw / 2}" y="23" text-anchor="middle" font-size="7.5" fill="var(--muted)">${sl2.wert}</text>`;
    });
    signale.forEach(([k2, name], j2) => {
      const y0 = top + j2 * hs, yH = y0 + 5, yL = y0 + hs - 9;
      o += `<text x="4" y="${y0 + hs / 2}" font-size="8.5" fill="var(--text)">${name}</text>`;
      let d2 = "", vor = null;
      slots.forEach((sl2, i) => sl2.sig[k2].forEach((l, q2) => {
        const x = L2 + i * sw + q2 * sw / 4, y2 = l ? yH : yL;
        if (vor === null) d2 = `M ${x} ${y2}`;
        else if (vor !== l) d2 += ` L ${x} ${l ? yL : yH} L ${x} ${y2}`;
        d2 += ` L ${x + sw / 4} ${y2}`;
        vor = l;
      }));
      o += `<path d="${d2}" fill="none" stroke="${FAEHIGKEITEN[bus].farbe}" stroke-width="1.6" stroke-linejoin="round"/>`;
    });
    o += `<line id="cursor" x1="${L2}" x2="${L2}" y1="2" y2="${H2 - 2}" stroke="var(--akzent)" stroke-width="1.2" opacity="0"/>`;
    return o + `</svg>`;
  }
  function renderBus() {
    document.querySelectorAll("#busTabs button").forEach((b) => b.classList.toggle("an", b.dataset.bus === bus));
    const el2 = $("#busInhalt");
    if (!bus || !B2) {
      el2.innerHTML = `<div class="klein">Einen Bus wählen – die beteiligten Pins leuchten auf dem Board, das Signal lässt sich abspielen.</div>`;
      return;
    }
    const T = BUSSE[bus], bb = B2.busse[bus], d2 = busSlots();
    let eingabe = "";
    if (bus === "uart") eingabe = `<label for="be1">Zeichen oder Byte senden (z. B. A, 0x55)</label><input id="be1" type="text" value="${busEingabe.uart}" maxlength="4">`;
    if (bus === "i2c") eingabe = `<div class="zeile" style="margin:0;flex-wrap:nowrap"><div style="flex:1"><label for="be2">Slave-Adresse (7 Bit)</label><input id="be2" type="text" value="${busEingabe.i2cAdr}" maxlength="4"></div>
    <div style="flex:1"><label for="be1">Datenbyte</label><input id="be1" type="text" value="${busEingabe.i2c}" maxlength="4"></div></div>`;
    if (bus === "spi") eingabe = `<div class="zeile" style="margin:0;flex-wrap:nowrap"><div style="flex:1"><label for="be1">Master sendet (MOSI)</label><input id="be1" type="text" value="${busEingabe.spi}" maxlength="4"></div>
    <div style="flex:1"><label for="be2">Slave antwortet (MISO)</label><input id="be2" type="text" value="${busEingabe.spiAntwort}" maxlength="4"></div></div>`;
    const zus = bus === "uart" ? `Byte ${hex2(d2.v)} = 0b${bin8(d2.v)} · gesendet wird LSB zuerst · 10 Bit je Zeichen → bei 9600 Baud ca. 1,04 ms` : bus === "i2c" ? `Adresse ${hex2(d2.a)} + W → erstes Byte auf dem Bus ${hex2(d2.a << 1)} · Daten ${hex2(d2.v)} · MSB zuerst` : `Master → Slave ${hex2(d2.v)}, gleichzeitig Slave → Master ${hex2(d2.m)} · Modus 0, MSB zuerst · Wert über den Bits: MOSI/MISO`;
    const code = bus === "uart" ? T.code(bb.serial) : bus === "spi" ? T.code(bb.cs) : T.code();
    const hinweis = bus === "uart" ? B2.uartHinweis : T.hinweis + (B2.mcu.arch === "stm32" ? " Beim UNO Q arbeiten alle Busse mit 3,3 V." : "");
    el2.innerHTML = `<h3 style="margin-top:0">${T.titel}</h3>
    <p class="bustext">${T.text}</p>
    <div class="klein" style="margin:.4rem 0">Auf dem ${B2.name}: ${bb.pins.filter((k2) => pinNachKey[k2] && !pinNachKey[k2].icsp).map((k2) => `<b>${pinNachKey[k2].id}</b> ${bb.rollen[k2] || ""}`).join(" · ")}</div>
    ${eingabe}
    ${diagrammSvg(d2)}
    <div class="klein" style="margin-top:.3rem">${zus}</div>
    <div class="zeile"><button id="abspielen" class="haupt">▶ Signal abspielen</button><span class="klein">Die Pins auf dem Board blinken im Takt mit.</span></div>
    <pre class="code">${hervor(code)}</pre>
    <div class="hinweis">${hinweis}</div>`;
    ["be1", "be2"].forEach((id2) => {
      const inp = el2.querySelector("#" + id2);
      if (!inp) return;
      inp.addEventListener("change", () => {
        const k2 = id2 === "be1" ? bus : bus === "i2c" ? "i2cAdr" : "spiAntwort";
        busEingabe[k2] = inp.value || (id2 === "be1" ? "A" : "0x00");
        renderBus();
      });
    });
    el2.querySelector("#abspielen").addEventListener("click", starteAbspielen);
  }
  function busWaehlen(b) {
    bus = bus === b ? null : b;
    abspielen = null;
    Object.keys(pegelBus).forEach((k2) => delete pegelBus[k2]);
    ledSetzen("TX", false);
    ledSetzen("RX", false);
    renderBus();
    alleFarben();
    verbindungenAufbauen();
    etikettenAufbauen();
  }
  document.querySelectorAll("#busTabs button").forEach((b) => b.addEventListener("click", () => busWaehlen(b.dataset.bus)));
  function starteAbspielen() {
    const d2 = busSlots();
    abspielen = { start: performance.now(), dauer: d2.slots.length * 380, ...d2 };
  }
  function abspielSchritt(jetzt) {
    if (!abspielen) return;
    const { slots, signale, start: start2, dauer } = abspielen;
    const t2 = (jetzt - start2) / dauer;
    const svg = document.getElementById("busSvg");
    if (t2 >= 1) {
      abspielen = null;
      Object.keys(pegelBus).forEach((k2) => delete pegelBus[k2]);
      ledSetzen("TX", false);
      ledSetzen("RX", false);
      if (svg) svg.querySelector("#cursor").setAttribute("opacity", 0);
      alleFarben();
      return;
    }
    const n2 = slots.length * 4, idx = Math.max(0, Math.min(n2 - 1, Math.floor(t2 * n2)));
    const sl2 = slots[Math.floor(idx / 4)];
    signale.forEach(([k2, , pins]) => pins.forEach((p2) => {
      pegelBus[p2] = sl2.sig[k2][idx % 4];
    }));
    if (bus === "uart") ledSetzen("TX", sl2.sig.TX[0] === 0);
    if (svg) {
      const L2 = 78, W2 = 400, x = L2 + Math.max(0, t2) * (W2 - L2 - 6);
      const c = svg.querySelector("#cursor");
      c.setAttribute("x1", x);
      c.setAttribute("x2", x);
      c.setAttribute("opacity", 1);
    }
    alleFarben();
  }
  function renderFilter() {
    $("#filter").innerHTML = Object.entries(FAEHIGKEITEN).map(([k2, v]) => `<button class="chip ${filter === k2 ? "an" : ""}" data-f="${k2}" style="--c:${v.farbe}" title="${v.text}"><i></i>${v.name}</button>`).join("");
    document.querySelectorAll("#filter .chip").forEach((c) => c.addEventListener("click", () => {
      filter = filter === c.dataset.f ? null : c.dataset.f;
      renderFilter();
      renderListe();
      alleFarben();
    }));
  }
  function renderListe() {
    const el2 = $("#pinliste");
    el2.innerHTML = B2.pins.map((p2) => `<button data-k="${p2.key}" class="${p2 === gewaehlt ? "sel" : ""} ${filter && !p2.f.includes(filter) ? "ab" : ""}"
    title="${p2.alt}">${p2.icsp ? icspName() + p2.icsp : p2.id}</button>`).join("");
    el2.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => waehlen(pinNachKey[b.dataset.k])));
  }
  function boardLaden(id2) {
    B2 = BOARDS.find((b) => b.id === id2) || BOARDS[0];
    arch = ARCH[B2.mcu.arch];
    try {
      localStorage.setItem("arduino-zwilling-board", B2.id);
    } catch (e2) {
    }
    if (location.hash !== "#" + B2.id) history.replaceState(null, "", "#" + B2.id);
    document.querySelectorAll("#boardWahl button").forEach((b) => b.classList.toggle("an", b.dataset.board === B2.id));
    document.title = `${B2.titel} – Digitaler Zwilling`;
    $("#brandName").textContent = B2.titel.replace("Arduino ", "").replace(" Rev3", "");
    szene.remove(boardGruppe);
    boardGruppe.traverse((o) => {
      if (o.geometry && o.geometry !== EINHEIT) o.geometry.dispose();
      const ms2 = Array.isArray(o.material) ? o.material : [o.material];
      ms2.forEach((m) => {
        if (m && m.map) m.map.dispose();
      });
    });
    boardGruppe = new jl();
    szene.add(boardGruppe);
    bauteile.length = 0;
    pickbar.length = 0;
    Object.keys(leds).forEach((k2) => delete leds[k2]);
    Object.keys(ledLicht).forEach((k2) => delete ledLicht[k2]);
    zustand = {};
    aussen = {};
    filter = null;
    bus = null;
    abspielen = null;
    hoverPin = null;
    pinNachKey = Object.fromEntries(B2.pins.map((p2) => [p2.key, p2]));
    platineBauen();
    B2.parts.forEach(teilBauen);
    pinsBauen();
    ledSetzen("ON", true, 3538794);
    ["L", "TX", "RX"].forEach((r) => ledSetzen(r, false, 16762161));
    const f = Math.max(B2.w, B2.h * 1.3) * S2 * Math.max(1, 1.45 / Math.max(0.3, kamera.aspect));
    kamera.position.set(0.09 * f, 1.25 * f, 1.22 * f);
    steuerung.target.set(0, 0, 0.03 * f);
    steuerung.update();
    $("#ansichtBtn").textContent = "↻ Unterseite";
    renderBoard();
    renderFilter();
    renderBus();
    waehlen(pinNachKey[B2.leds.ledPin] || B2.pins.find((p2) => p2.id === "D13") || B2.pins.find((p2) => p2.typ === "io"));
  }
  document.querySelectorAll("#boardWahl button").forEach((b) => b.addEventListener("click", () => boardLaden(b.dataset.board)));
  window.addEventListener("hashchange", () => {
    const id2 = location.hash.slice(1);
    if (BOARDS.some((b) => b.id === id2) && id2 !== B2.id) boardLaden(id2);
  });
  $("#ansichtBtn").addEventListener("click", () => {
    const v = kamera.position.clone().sub(steuerung.target);
    v.y = -v.y;
    kamera.position.copy(steuerung.target.clone().add(v));
    $("#ansichtBtn").textContent = kamera.position.y < 0 ? "↻ Oberseite" : "↻ Unterseite";
  });
  function groesse() {
    const w2 = szeneEl.clientWidth, h = szeneEl.clientHeight;
    renderer.setSize(w2, h, false);
    kamera.aspect = w2 / h;
    kamera.updateProjectionMatrix();
  }
  new ResizeObserver(groesse).observe(szeneEl);
  groesse();
  var uhr = new Np();
  function schleife(jetzt) {
    requestAnimationFrame(schleife);
    uhr.getDelta();
    const t2 = uhr.elapsedTime;
    steuerung.update();
    abspielSchritt(jetzt);
    if (gewaehlt && gewaehlt.oben) {
      saeule.visible = kamera.position.y > 0;
      saeule.position.copy(gewaehlt.oben).add(new Ci(0, 0.62, 0));
      saeuleMat.opacity = 0.35 + 0.2 * Math.sin(t2 * 3);
      padMarker.material.opacity = 0.6 + 0.4 * Math.sin(t2 * 4);
    }
    gitter.visible = kamera.position.y > 0;
    renderer.render(szene, kamera);
    etikettenSetzen();
  }
  var start = location.hash.slice(1);
  if (!BOARDS.some((b) => b.id === start)) {
    try {
      start = localStorage.getItem("arduino-zwilling-board");
    } catch (e2) {
      start = null;
    }
  }
  boardLaden(start || "uno");
  requestAnimationFrame(schleife);
  window.__zw = { waehlen, busWaehlen, boardLaden, get pinNachKey() {
    return pinNachKey;
  }, get B() {
    return B2;
  } };
})();
