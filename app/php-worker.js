var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x3) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x3, {
  get: (a, b3) => (typeof require !== "undefined" ? require : a)[b3]
}) : x3)(function(x3) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x3 + '" is not supported');
});
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// Mobile/node_modules/base64-js/index.js
var require_base64_js = __commonJS({
  "Mobile/node_modules/base64-js/index.js"(exports) {
    "use strict";
    init_buffer_inject();
    exports.byteLength = byteLength;
    exports.toByteArray = toByteArray;
    exports.fromByteArray = fromByteArray;
    var lookup = [];
    var revLookup = [];
    var Arr = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
    var code = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    for (i = 0, len = code.length; i < len; ++i) {
      lookup[i] = code[i];
      revLookup[code.charCodeAt(i)] = i;
    }
    var i;
    var len;
    revLookup["-".charCodeAt(0)] = 62;
    revLookup["_".charCodeAt(0)] = 63;
    function getLens(b64) {
      var len2 = b64.length;
      if (len2 % 4 > 0) {
        throw new Error("Invalid string. Length must be a multiple of 4");
      }
      var validLen = b64.indexOf("=");
      if (validLen === -1) validLen = len2;
      var placeHoldersLen = validLen === len2 ? 0 : 4 - validLen % 4;
      return [validLen, placeHoldersLen];
    }
    function byteLength(b64) {
      var lens = getLens(b64);
      var validLen = lens[0];
      var placeHoldersLen = lens[1];
      return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
    }
    function _byteLength(b64, validLen, placeHoldersLen) {
      return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
    }
    function toByteArray(b64) {
      var tmp;
      var lens = getLens(b64);
      var validLen = lens[0];
      var placeHoldersLen = lens[1];
      var arr = new Arr(_byteLength(b64, validLen, placeHoldersLen));
      var curByte = 0;
      var len2 = placeHoldersLen > 0 ? validLen - 4 : validLen;
      var i2;
      for (i2 = 0; i2 < len2; i2 += 4) {
        tmp = revLookup[b64.charCodeAt(i2)] << 18 | revLookup[b64.charCodeAt(i2 + 1)] << 12 | revLookup[b64.charCodeAt(i2 + 2)] << 6 | revLookup[b64.charCodeAt(i2 + 3)];
        arr[curByte++] = tmp >> 16 & 255;
        arr[curByte++] = tmp >> 8 & 255;
        arr[curByte++] = tmp & 255;
      }
      if (placeHoldersLen === 2) {
        tmp = revLookup[b64.charCodeAt(i2)] << 2 | revLookup[b64.charCodeAt(i2 + 1)] >> 4;
        arr[curByte++] = tmp & 255;
      }
      if (placeHoldersLen === 1) {
        tmp = revLookup[b64.charCodeAt(i2)] << 10 | revLookup[b64.charCodeAt(i2 + 1)] << 4 | revLookup[b64.charCodeAt(i2 + 2)] >> 2;
        arr[curByte++] = tmp >> 8 & 255;
        arr[curByte++] = tmp & 255;
      }
      return arr;
    }
    function tripletToBase64(num) {
      return lookup[num >> 18 & 63] + lookup[num >> 12 & 63] + lookup[num >> 6 & 63] + lookup[num & 63];
    }
    function encodeChunk(uint8, start, end) {
      var tmp;
      var output = [];
      for (var i2 = start; i2 < end; i2 += 3) {
        tmp = (uint8[i2] << 16 & 16711680) + (uint8[i2 + 1] << 8 & 65280) + (uint8[i2 + 2] & 255);
        output.push(tripletToBase64(tmp));
      }
      return output.join("");
    }
    function fromByteArray(uint8) {
      var tmp;
      var len2 = uint8.length;
      var extraBytes = len2 % 3;
      var parts = [];
      var maxChunkLength = 16383;
      for (var i2 = 0, len22 = len2 - extraBytes; i2 < len22; i2 += maxChunkLength) {
        parts.push(encodeChunk(uint8, i2, i2 + maxChunkLength > len22 ? len22 : i2 + maxChunkLength));
      }
      if (extraBytes === 1) {
        tmp = uint8[len2 - 1];
        parts.push(
          lookup[tmp >> 2] + lookup[tmp << 4 & 63] + "=="
        );
      } else if (extraBytes === 2) {
        tmp = (uint8[len2 - 2] << 8) + uint8[len2 - 1];
        parts.push(
          lookup[tmp >> 10] + lookup[tmp >> 4 & 63] + lookup[tmp << 2 & 63] + "="
        );
      }
      return parts.join("");
    }
  }
});

// Mobile/node_modules/ieee754/index.js
var require_ieee754 = __commonJS({
  "Mobile/node_modules/ieee754/index.js"(exports) {
    init_buffer_inject();
    exports.read = function(buffer, offset, isLE, mLen, nBytes) {
      var e, m2;
      var eLen = nBytes * 8 - mLen - 1;
      var eMax = (1 << eLen) - 1;
      var eBias = eMax >> 1;
      var nBits = -7;
      var i = isLE ? nBytes - 1 : 0;
      var d3 = isLE ? -1 : 1;
      var s = buffer[offset + i];
      i += d3;
      e = s & (1 << -nBits) - 1;
      s >>= -nBits;
      nBits += eLen;
      for (; nBits > 0; e = e * 256 + buffer[offset + i], i += d3, nBits -= 8) {
      }
      m2 = e & (1 << -nBits) - 1;
      e >>= -nBits;
      nBits += mLen;
      for (; nBits > 0; m2 = m2 * 256 + buffer[offset + i], i += d3, nBits -= 8) {
      }
      if (e === 0) {
        e = 1 - eBias;
      } else if (e === eMax) {
        return m2 ? NaN : (s ? -1 : 1) * Infinity;
      } else {
        m2 = m2 + Math.pow(2, mLen);
        e = e - eBias;
      }
      return (s ? -1 : 1) * m2 * Math.pow(2, e - mLen);
    };
    exports.write = function(buffer, value, offset, isLE, mLen, nBytes) {
      var e, m2, c4;
      var eLen = nBytes * 8 - mLen - 1;
      var eMax = (1 << eLen) - 1;
      var eBias = eMax >> 1;
      var rt = mLen === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
      var i = isLE ? 0 : nBytes - 1;
      var d3 = isLE ? 1 : -1;
      var s = value < 0 || value === 0 && 1 / value < 0 ? 1 : 0;
      value = Math.abs(value);
      if (isNaN(value) || value === Infinity) {
        m2 = isNaN(value) ? 1 : 0;
        e = eMax;
      } else {
        e = Math.floor(Math.log(value) / Math.LN2);
        if (value * (c4 = Math.pow(2, -e)) < 1) {
          e--;
          c4 *= 2;
        }
        if (e + eBias >= 1) {
          value += rt / c4;
        } else {
          value += rt * Math.pow(2, 1 - eBias);
        }
        if (value * c4 >= 2) {
          e++;
          c4 /= 2;
        }
        if (e + eBias >= eMax) {
          m2 = 0;
          e = eMax;
        } else if (e + eBias >= 1) {
          m2 = (value * c4 - 1) * Math.pow(2, mLen);
          e = e + eBias;
        } else {
          m2 = value * Math.pow(2, eBias - 1) * Math.pow(2, mLen);
          e = 0;
        }
      }
      for (; mLen >= 8; buffer[offset + i] = m2 & 255, i += d3, m2 /= 256, mLen -= 8) {
      }
      e = e << mLen | m2;
      eLen += mLen;
      for (; eLen > 0; buffer[offset + i] = e & 255, i += d3, e /= 256, eLen -= 8) {
      }
      buffer[offset + i - d3] |= s * 128;
    };
  }
});

// Mobile/node_modules/buffer/index.js
var require_buffer = __commonJS({
  "Mobile/node_modules/buffer/index.js"(exports) {
    "use strict";
    init_buffer_inject();
    var base642 = require_base64_js();
    var ieee754 = require_ieee754();
    var customInspectSymbol = typeof Symbol === "function" && typeof Symbol["for"] === "function" ? Symbol["for"]("nodejs.util.inspect.custom") : null;
    exports.Buffer = Buffer3;
    exports.SlowBuffer = SlowBuffer;
    exports.INSPECT_MAX_BYTES = 50;
    var K_MAX_LENGTH = 2147483647;
    exports.kMaxLength = K_MAX_LENGTH;
    Buffer3.TYPED_ARRAY_SUPPORT = typedArraySupport();
    if (!Buffer3.TYPED_ARRAY_SUPPORT && typeof console !== "undefined" && typeof console.error === "function") {
      console.error(
        "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."
      );
    }
    function typedArraySupport() {
      try {
        const arr = new Uint8Array(1);
        const proto = { foo: function() {
          return 42;
        } };
        Object.setPrototypeOf(proto, Uint8Array.prototype);
        Object.setPrototypeOf(arr, proto);
        return arr.foo() === 42;
      } catch (e) {
        return false;
      }
    }
    Object.defineProperty(Buffer3.prototype, "parent", {
      enumerable: true,
      get: function() {
        if (!Buffer3.isBuffer(this)) return void 0;
        return this.buffer;
      }
    });
    Object.defineProperty(Buffer3.prototype, "offset", {
      enumerable: true,
      get: function() {
        if (!Buffer3.isBuffer(this)) return void 0;
        return this.byteOffset;
      }
    });
    function createBuffer(length) {
      if (length > K_MAX_LENGTH) {
        throw new RangeError('The value "' + length + '" is invalid for option "size"');
      }
      const buf = new Uint8Array(length);
      Object.setPrototypeOf(buf, Buffer3.prototype);
      return buf;
    }
    function Buffer3(arg, encodingOrOffset, length) {
      if (typeof arg === "number") {
        if (typeof encodingOrOffset === "string") {
          throw new TypeError(
            'The "string" argument must be of type string. Received type number'
          );
        }
        return allocUnsafe(arg);
      }
      return from(arg, encodingOrOffset, length);
    }
    Buffer3.poolSize = 8192;
    function from(value, encodingOrOffset, length) {
      if (typeof value === "string") {
        return fromString(value, encodingOrOffset);
      }
      if (ArrayBuffer.isView(value)) {
        return fromArrayView(value);
      }
      if (value == null) {
        throw new TypeError(
          "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
        );
      }
      if (isInstance(value, ArrayBuffer) || value && isInstance(value.buffer, ArrayBuffer)) {
        return fromArrayBuffer(value, encodingOrOffset, length);
      }
      if (typeof SharedArrayBuffer !== "undefined" && (isInstance(value, SharedArrayBuffer) || value && isInstance(value.buffer, SharedArrayBuffer))) {
        return fromArrayBuffer(value, encodingOrOffset, length);
      }
      if (typeof value === "number") {
        throw new TypeError(
          'The "value" argument must not be of type number. Received type number'
        );
      }
      const valueOf = value.valueOf && value.valueOf();
      if (valueOf != null && valueOf !== value) {
        return Buffer3.from(valueOf, encodingOrOffset, length);
      }
      const b3 = fromObject(value);
      if (b3) return b3;
      if (typeof Symbol !== "undefined" && Symbol.toPrimitive != null && typeof value[Symbol.toPrimitive] === "function") {
        return Buffer3.from(value[Symbol.toPrimitive]("string"), encodingOrOffset, length);
      }
      throw new TypeError(
        "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
      );
    }
    Buffer3.from = function(value, encodingOrOffset, length) {
      return from(value, encodingOrOffset, length);
    };
    Object.setPrototypeOf(Buffer3.prototype, Uint8Array.prototype);
    Object.setPrototypeOf(Buffer3, Uint8Array);
    function assertSize(size) {
      if (typeof size !== "number") {
        throw new TypeError('"size" argument must be of type number');
      } else if (size < 0) {
        throw new RangeError('The value "' + size + '" is invalid for option "size"');
      }
    }
    function alloc(size, fill, encoding) {
      assertSize(size);
      if (size <= 0) {
        return createBuffer(size);
      }
      if (fill !== void 0) {
        return typeof encoding === "string" ? createBuffer(size).fill(fill, encoding) : createBuffer(size).fill(fill);
      }
      return createBuffer(size);
    }
    Buffer3.alloc = function(size, fill, encoding) {
      return alloc(size, fill, encoding);
    };
    function allocUnsafe(size) {
      assertSize(size);
      return createBuffer(size < 0 ? 0 : checked(size) | 0);
    }
    Buffer3.allocUnsafe = function(size) {
      return allocUnsafe(size);
    };
    Buffer3.allocUnsafeSlow = function(size) {
      return allocUnsafe(size);
    };
    function fromString(string, encoding) {
      if (typeof encoding !== "string" || encoding === "") {
        encoding = "utf8";
      }
      if (!Buffer3.isEncoding(encoding)) {
        throw new TypeError("Unknown encoding: " + encoding);
      }
      const length = byteLength(string, encoding) | 0;
      let buf = createBuffer(length);
      const actual = buf.write(string, encoding);
      if (actual !== length) {
        buf = buf.slice(0, actual);
      }
      return buf;
    }
    function fromArrayLike(array) {
      const length = array.length < 0 ? 0 : checked(array.length) | 0;
      const buf = createBuffer(length);
      for (let i = 0; i < length; i += 1) {
        buf[i] = array[i] & 255;
      }
      return buf;
    }
    function fromArrayView(arrayView) {
      if (isInstance(arrayView, Uint8Array)) {
        const copy = new Uint8Array(arrayView);
        return fromArrayBuffer(copy.buffer, copy.byteOffset, copy.byteLength);
      }
      return fromArrayLike(arrayView);
    }
    function fromArrayBuffer(array, byteOffset, length) {
      if (byteOffset < 0 || array.byteLength < byteOffset) {
        throw new RangeError('"offset" is outside of buffer bounds');
      }
      if (array.byteLength < byteOffset + (length || 0)) {
        throw new RangeError('"length" is outside of buffer bounds');
      }
      let buf;
      if (byteOffset === void 0 && length === void 0) {
        buf = new Uint8Array(array);
      } else if (length === void 0) {
        buf = new Uint8Array(array, byteOffset);
      } else {
        buf = new Uint8Array(array, byteOffset, length);
      }
      Object.setPrototypeOf(buf, Buffer3.prototype);
      return buf;
    }
    function fromObject(obj) {
      if (Buffer3.isBuffer(obj)) {
        const len = checked(obj.length) | 0;
        const buf = createBuffer(len);
        if (buf.length === 0) {
          return buf;
        }
        obj.copy(buf, 0, 0, len);
        return buf;
      }
      if (obj.length !== void 0) {
        if (typeof obj.length !== "number" || numberIsNaN(obj.length)) {
          return createBuffer(0);
        }
        return fromArrayLike(obj);
      }
      if (obj.type === "Buffer" && Array.isArray(obj.data)) {
        return fromArrayLike(obj.data);
      }
    }
    function checked(length) {
      if (length >= K_MAX_LENGTH) {
        throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + K_MAX_LENGTH.toString(16) + " bytes");
      }
      return length | 0;
    }
    function SlowBuffer(length) {
      if (+length != length) {
        length = 0;
      }
      return Buffer3.alloc(+length);
    }
    Buffer3.isBuffer = function isBuffer(b3) {
      return b3 != null && b3._isBuffer === true && b3 !== Buffer3.prototype;
    };
    Buffer3.compare = function compare(a, b3) {
      if (isInstance(a, Uint8Array)) a = Buffer3.from(a, a.offset, a.byteLength);
      if (isInstance(b3, Uint8Array)) b3 = Buffer3.from(b3, b3.offset, b3.byteLength);
      if (!Buffer3.isBuffer(a) || !Buffer3.isBuffer(b3)) {
        throw new TypeError(
          'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
        );
      }
      if (a === b3) return 0;
      let x3 = a.length;
      let y2 = b3.length;
      for (let i = 0, len = Math.min(x3, y2); i < len; ++i) {
        if (a[i] !== b3[i]) {
          x3 = a[i];
          y2 = b3[i];
          break;
        }
      }
      if (x3 < y2) return -1;
      if (y2 < x3) return 1;
      return 0;
    };
    Buffer3.isEncoding = function isEncoding(encoding) {
      switch (String(encoding).toLowerCase()) {
        case "hex":
        case "utf8":
        case "utf-8":
        case "ascii":
        case "latin1":
        case "binary":
        case "base64":
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return true;
        default:
          return false;
      }
    };
    Buffer3.concat = function concat(list2, length) {
      if (!Array.isArray(list2)) {
        throw new TypeError('"list" argument must be an Array of Buffers');
      }
      if (list2.length === 0) {
        return Buffer3.alloc(0);
      }
      let i;
      if (length === void 0) {
        length = 0;
        for (i = 0; i < list2.length; ++i) {
          length += list2[i].length;
        }
      }
      const buffer = Buffer3.allocUnsafe(length);
      let pos = 0;
      for (i = 0; i < list2.length; ++i) {
        let buf = list2[i];
        if (isInstance(buf, Uint8Array)) {
          if (pos + buf.length > buffer.length) {
            if (!Buffer3.isBuffer(buf)) buf = Buffer3.from(buf);
            buf.copy(buffer, pos);
          } else {
            Uint8Array.prototype.set.call(
              buffer,
              buf,
              pos
            );
          }
        } else if (!Buffer3.isBuffer(buf)) {
          throw new TypeError('"list" argument must be an Array of Buffers');
        } else {
          buf.copy(buffer, pos);
        }
        pos += buf.length;
      }
      return buffer;
    };
    function byteLength(string, encoding) {
      if (Buffer3.isBuffer(string)) {
        return string.length;
      }
      if (ArrayBuffer.isView(string) || isInstance(string, ArrayBuffer)) {
        return string.byteLength;
      }
      if (typeof string !== "string") {
        throw new TypeError(
          'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof string
        );
      }
      const len = string.length;
      const mustMatch = arguments.length > 2 && arguments[2] === true;
      if (!mustMatch && len === 0) return 0;
      let loweredCase = false;
      for (; ; ) {
        switch (encoding) {
          case "ascii":
          case "latin1":
          case "binary":
            return len;
          case "utf8":
          case "utf-8":
            return utf8ToBytes(string).length;
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return len * 2;
          case "hex":
            return len >>> 1;
          case "base64":
            return base64ToBytes(string).length;
          default:
            if (loweredCase) {
              return mustMatch ? -1 : utf8ToBytes(string).length;
            }
            encoding = ("" + encoding).toLowerCase();
            loweredCase = true;
        }
      }
    }
    Buffer3.byteLength = byteLength;
    function slowToString(encoding, start, end) {
      let loweredCase = false;
      if (start === void 0 || start < 0) {
        start = 0;
      }
      if (start > this.length) {
        return "";
      }
      if (end === void 0 || end > this.length) {
        end = this.length;
      }
      if (end <= 0) {
        return "";
      }
      end >>>= 0;
      start >>>= 0;
      if (end <= start) {
        return "";
      }
      if (!encoding) encoding = "utf8";
      while (true) {
        switch (encoding) {
          case "hex":
            return hexSlice(this, start, end);
          case "utf8":
          case "utf-8":
            return utf8Slice(this, start, end);
          case "ascii":
            return asciiSlice(this, start, end);
          case "latin1":
          case "binary":
            return latin1Slice(this, start, end);
          case "base64":
            return base64Slice(this, start, end);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return utf16leSlice(this, start, end);
          default:
            if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
            encoding = (encoding + "").toLowerCase();
            loweredCase = true;
        }
      }
    }
    Buffer3.prototype._isBuffer = true;
    function swap(b3, n2, m2) {
      const i = b3[n2];
      b3[n2] = b3[m2];
      b3[m2] = i;
    }
    Buffer3.prototype.swap16 = function swap16() {
      const len = this.length;
      if (len % 2 !== 0) {
        throw new RangeError("Buffer size must be a multiple of 16-bits");
      }
      for (let i = 0; i < len; i += 2) {
        swap(this, i, i + 1);
      }
      return this;
    };
    Buffer3.prototype.swap32 = function swap32() {
      const len = this.length;
      if (len % 4 !== 0) {
        throw new RangeError("Buffer size must be a multiple of 32-bits");
      }
      for (let i = 0; i < len; i += 4) {
        swap(this, i, i + 3);
        swap(this, i + 1, i + 2);
      }
      return this;
    };
    Buffer3.prototype.swap64 = function swap64() {
      const len = this.length;
      if (len % 8 !== 0) {
        throw new RangeError("Buffer size must be a multiple of 64-bits");
      }
      for (let i = 0; i < len; i += 8) {
        swap(this, i, i + 7);
        swap(this, i + 1, i + 6);
        swap(this, i + 2, i + 5);
        swap(this, i + 3, i + 4);
      }
      return this;
    };
    Buffer3.prototype.toString = function toString() {
      const length = this.length;
      if (length === 0) return "";
      if (arguments.length === 0) return utf8Slice(this, 0, length);
      return slowToString.apply(this, arguments);
    };
    Buffer3.prototype.toLocaleString = Buffer3.prototype.toString;
    Buffer3.prototype.equals = function equals(b3) {
      if (!Buffer3.isBuffer(b3)) throw new TypeError("Argument must be a Buffer");
      if (this === b3) return true;
      return Buffer3.compare(this, b3) === 0;
    };
    Buffer3.prototype.inspect = function inspect() {
      let str = "";
      const max = exports.INSPECT_MAX_BYTES;
      str = this.toString("hex", 0, max).replace(/(.{2})/g, "$1 ").trim();
      if (this.length > max) str += " ... ";
      return "<Buffer " + str + ">";
    };
    if (customInspectSymbol) {
      Buffer3.prototype[customInspectSymbol] = Buffer3.prototype.inspect;
    }
    Buffer3.prototype.compare = function compare(target, start, end, thisStart, thisEnd) {
      if (isInstance(target, Uint8Array)) {
        target = Buffer3.from(target, target.offset, target.byteLength);
      }
      if (!Buffer3.isBuffer(target)) {
        throw new TypeError(
          'The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof target
        );
      }
      if (start === void 0) {
        start = 0;
      }
      if (end === void 0) {
        end = target ? target.length : 0;
      }
      if (thisStart === void 0) {
        thisStart = 0;
      }
      if (thisEnd === void 0) {
        thisEnd = this.length;
      }
      if (start < 0 || end > target.length || thisStart < 0 || thisEnd > this.length) {
        throw new RangeError("out of range index");
      }
      if (thisStart >= thisEnd && start >= end) {
        return 0;
      }
      if (thisStart >= thisEnd) {
        return -1;
      }
      if (start >= end) {
        return 1;
      }
      start >>>= 0;
      end >>>= 0;
      thisStart >>>= 0;
      thisEnd >>>= 0;
      if (this === target) return 0;
      let x3 = thisEnd - thisStart;
      let y2 = end - start;
      const len = Math.min(x3, y2);
      const thisCopy = this.slice(thisStart, thisEnd);
      const targetCopy = target.slice(start, end);
      for (let i = 0; i < len; ++i) {
        if (thisCopy[i] !== targetCopy[i]) {
          x3 = thisCopy[i];
          y2 = targetCopy[i];
          break;
        }
      }
      if (x3 < y2) return -1;
      if (y2 < x3) return 1;
      return 0;
    };
    function bidirectionalIndexOf(buffer, val, byteOffset, encoding, dir) {
      if (buffer.length === 0) return -1;
      if (typeof byteOffset === "string") {
        encoding = byteOffset;
        byteOffset = 0;
      } else if (byteOffset > 2147483647) {
        byteOffset = 2147483647;
      } else if (byteOffset < -2147483648) {
        byteOffset = -2147483648;
      }
      byteOffset = +byteOffset;
      if (numberIsNaN(byteOffset)) {
        byteOffset = dir ? 0 : buffer.length - 1;
      }
      if (byteOffset < 0) byteOffset = buffer.length + byteOffset;
      if (byteOffset >= buffer.length) {
        if (dir) return -1;
        else byteOffset = buffer.length - 1;
      } else if (byteOffset < 0) {
        if (dir) byteOffset = 0;
        else return -1;
      }
      if (typeof val === "string") {
        val = Buffer3.from(val, encoding);
      }
      if (Buffer3.isBuffer(val)) {
        if (val.length === 0) {
          return -1;
        }
        return arrayIndexOf(buffer, val, byteOffset, encoding, dir);
      } else if (typeof val === "number") {
        val = val & 255;
        if (typeof Uint8Array.prototype.indexOf === "function") {
          if (dir) {
            return Uint8Array.prototype.indexOf.call(buffer, val, byteOffset);
          } else {
            return Uint8Array.prototype.lastIndexOf.call(buffer, val, byteOffset);
          }
        }
        return arrayIndexOf(buffer, [val], byteOffset, encoding, dir);
      }
      throw new TypeError("val must be string, number or Buffer");
    }
    function arrayIndexOf(arr, val, byteOffset, encoding, dir) {
      let indexSize = 1;
      let arrLength = arr.length;
      let valLength = val.length;
      if (encoding !== void 0) {
        encoding = String(encoding).toLowerCase();
        if (encoding === "ucs2" || encoding === "ucs-2" || encoding === "utf16le" || encoding === "utf-16le") {
          if (arr.length < 2 || val.length < 2) {
            return -1;
          }
          indexSize = 2;
          arrLength /= 2;
          valLength /= 2;
          byteOffset /= 2;
        }
      }
      function read(buf, i2) {
        if (indexSize === 1) {
          return buf[i2];
        } else {
          return buf.readUInt16BE(i2 * indexSize);
        }
      }
      let i;
      if (dir) {
        let foundIndex = -1;
        for (i = byteOffset; i < arrLength; i++) {
          if (read(arr, i) === read(val, foundIndex === -1 ? 0 : i - foundIndex)) {
            if (foundIndex === -1) foundIndex = i;
            if (i - foundIndex + 1 === valLength) return foundIndex * indexSize;
          } else {
            if (foundIndex !== -1) i -= i - foundIndex;
            foundIndex = -1;
          }
        }
      } else {
        if (byteOffset + valLength > arrLength) byteOffset = arrLength - valLength;
        for (i = byteOffset; i >= 0; i--) {
          let found = true;
          for (let j3 = 0; j3 < valLength; j3++) {
            if (read(arr, i + j3) !== read(val, j3)) {
              found = false;
              break;
            }
          }
          if (found) return i;
        }
      }
      return -1;
    }
    Buffer3.prototype.includes = function includes(val, byteOffset, encoding) {
      return this.indexOf(val, byteOffset, encoding) !== -1;
    };
    Buffer3.prototype.indexOf = function indexOf(val, byteOffset, encoding) {
      return bidirectionalIndexOf(this, val, byteOffset, encoding, true);
    };
    Buffer3.prototype.lastIndexOf = function lastIndexOf(val, byteOffset, encoding) {
      return bidirectionalIndexOf(this, val, byteOffset, encoding, false);
    };
    function hexWrite(buf, string, offset, length) {
      offset = Number(offset) || 0;
      const remaining = buf.length - offset;
      if (!length) {
        length = remaining;
      } else {
        length = Number(length);
        if (length > remaining) {
          length = remaining;
        }
      }
      const strLen = string.length;
      if (length > strLen / 2) {
        length = strLen / 2;
      }
      let i;
      for (i = 0; i < length; ++i) {
        const parsed = parseInt(string.substr(i * 2, 2), 16);
        if (numberIsNaN(parsed)) return i;
        buf[offset + i] = parsed;
      }
      return i;
    }
    function utf8Write(buf, string, offset, length) {
      return blitBuffer(utf8ToBytes(string, buf.length - offset), buf, offset, length);
    }
    function asciiWrite(buf, string, offset, length) {
      return blitBuffer(asciiToBytes(string), buf, offset, length);
    }
    function base64Write(buf, string, offset, length) {
      return blitBuffer(base64ToBytes(string), buf, offset, length);
    }
    function ucs2Write(buf, string, offset, length) {
      return blitBuffer(utf16leToBytes(string, buf.length - offset), buf, offset, length);
    }
    Buffer3.prototype.write = function write2(string, offset, length, encoding) {
      if (offset === void 0) {
        encoding = "utf8";
        length = this.length;
        offset = 0;
      } else if (length === void 0 && typeof offset === "string") {
        encoding = offset;
        length = this.length;
        offset = 0;
      } else if (isFinite(offset)) {
        offset = offset >>> 0;
        if (isFinite(length)) {
          length = length >>> 0;
          if (encoding === void 0) encoding = "utf8";
        } else {
          encoding = length;
          length = void 0;
        }
      } else {
        throw new Error(
          "Buffer.write(string, encoding, offset[, length]) is no longer supported"
        );
      }
      const remaining = this.length - offset;
      if (length === void 0 || length > remaining) length = remaining;
      if (string.length > 0 && (length < 0 || offset < 0) || offset > this.length) {
        throw new RangeError("Attempt to write outside buffer bounds");
      }
      if (!encoding) encoding = "utf8";
      let loweredCase = false;
      for (; ; ) {
        switch (encoding) {
          case "hex":
            return hexWrite(this, string, offset, length);
          case "utf8":
          case "utf-8":
            return utf8Write(this, string, offset, length);
          case "ascii":
          case "latin1":
          case "binary":
            return asciiWrite(this, string, offset, length);
          case "base64":
            return base64Write(this, string, offset, length);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return ucs2Write(this, string, offset, length);
          default:
            if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
            encoding = ("" + encoding).toLowerCase();
            loweredCase = true;
        }
      }
    };
    Buffer3.prototype.toJSON = function toJSON2() {
      return {
        type: "Buffer",
        data: Array.prototype.slice.call(this._arr || this, 0)
      };
    };
    function base64Slice(buf, start, end) {
      if (start === 0 && end === buf.length) {
        return base642.fromByteArray(buf);
      } else {
        return base642.fromByteArray(buf.slice(start, end));
      }
    }
    function utf8Slice(buf, start, end) {
      end = Math.min(buf.length, end);
      const res = [];
      let i = start;
      while (i < end) {
        const firstByte = buf[i];
        let codePoint = null;
        let bytesPerSequence = firstByte > 239 ? 4 : firstByte > 223 ? 3 : firstByte > 191 ? 2 : 1;
        if (i + bytesPerSequence <= end) {
          let secondByte, thirdByte, fourthByte, tempCodePoint;
          switch (bytesPerSequence) {
            case 1:
              if (firstByte < 128) {
                codePoint = firstByte;
              }
              break;
            case 2:
              secondByte = buf[i + 1];
              if ((secondByte & 192) === 128) {
                tempCodePoint = (firstByte & 31) << 6 | secondByte & 63;
                if (tempCodePoint > 127) {
                  codePoint = tempCodePoint;
                }
              }
              break;
            case 3:
              secondByte = buf[i + 1];
              thirdByte = buf[i + 2];
              if ((secondByte & 192) === 128 && (thirdByte & 192) === 128) {
                tempCodePoint = (firstByte & 15) << 12 | (secondByte & 63) << 6 | thirdByte & 63;
                if (tempCodePoint > 2047 && (tempCodePoint < 55296 || tempCodePoint > 57343)) {
                  codePoint = tempCodePoint;
                }
              }
              break;
            case 4:
              secondByte = buf[i + 1];
              thirdByte = buf[i + 2];
              fourthByte = buf[i + 3];
              if ((secondByte & 192) === 128 && (thirdByte & 192) === 128 && (fourthByte & 192) === 128) {
                tempCodePoint = (firstByte & 15) << 18 | (secondByte & 63) << 12 | (thirdByte & 63) << 6 | fourthByte & 63;
                if (tempCodePoint > 65535 && tempCodePoint < 1114112) {
                  codePoint = tempCodePoint;
                }
              }
          }
        }
        if (codePoint === null) {
          codePoint = 65533;
          bytesPerSequence = 1;
        } else if (codePoint > 65535) {
          codePoint -= 65536;
          res.push(codePoint >>> 10 & 1023 | 55296);
          codePoint = 56320 | codePoint & 1023;
        }
        res.push(codePoint);
        i += bytesPerSequence;
      }
      return decodeCodePointsArray(res);
    }
    var MAX_ARGUMENTS_LENGTH = 4096;
    function decodeCodePointsArray(codePoints) {
      const len = codePoints.length;
      if (len <= MAX_ARGUMENTS_LENGTH) {
        return String.fromCharCode.apply(String, codePoints);
      }
      let res = "";
      let i = 0;
      while (i < len) {
        res += String.fromCharCode.apply(
          String,
          codePoints.slice(i, i += MAX_ARGUMENTS_LENGTH)
        );
      }
      return res;
    }
    function asciiSlice(buf, start, end) {
      let ret = "";
      end = Math.min(buf.length, end);
      for (let i = start; i < end; ++i) {
        ret += String.fromCharCode(buf[i] & 127);
      }
      return ret;
    }
    function latin1Slice(buf, start, end) {
      let ret = "";
      end = Math.min(buf.length, end);
      for (let i = start; i < end; ++i) {
        ret += String.fromCharCode(buf[i]);
      }
      return ret;
    }
    function hexSlice(buf, start, end) {
      const len = buf.length;
      if (!start || start < 0) start = 0;
      if (!end || end < 0 || end > len) end = len;
      let out = "";
      for (let i = start; i < end; ++i) {
        out += hexSliceLookupTable[buf[i]];
      }
      return out;
    }
    function utf16leSlice(buf, start, end) {
      const bytes = buf.slice(start, end);
      let res = "";
      for (let i = 0; i < bytes.length - 1; i += 2) {
        res += String.fromCharCode(bytes[i] + bytes[i + 1] * 256);
      }
      return res;
    }
    Buffer3.prototype.slice = function slice(start, end) {
      const len = this.length;
      start = ~~start;
      end = end === void 0 ? len : ~~end;
      if (start < 0) {
        start += len;
        if (start < 0) start = 0;
      } else if (start > len) {
        start = len;
      }
      if (end < 0) {
        end += len;
        if (end < 0) end = 0;
      } else if (end > len) {
        end = len;
      }
      if (end < start) end = start;
      const newBuf = this.subarray(start, end);
      Object.setPrototypeOf(newBuf, Buffer3.prototype);
      return newBuf;
    };
    function checkOffset(offset, ext, length) {
      if (offset % 1 !== 0 || offset < 0) throw new RangeError("offset is not uint");
      if (offset + ext > length) throw new RangeError("Trying to access beyond buffer length");
    }
    Buffer3.prototype.readUintLE = Buffer3.prototype.readUIntLE = function readUIntLE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) checkOffset(offset, byteLength2, this.length);
      let val = this[offset];
      let mul = 1;
      let i = 0;
      while (++i < byteLength2 && (mul *= 256)) {
        val += this[offset + i] * mul;
      }
      return val;
    };
    Buffer3.prototype.readUintBE = Buffer3.prototype.readUIntBE = function readUIntBE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) {
        checkOffset(offset, byteLength2, this.length);
      }
      let val = this[offset + --byteLength2];
      let mul = 1;
      while (byteLength2 > 0 && (mul *= 256)) {
        val += this[offset + --byteLength2] * mul;
      }
      return val;
    };
    Buffer3.prototype.readUint8 = Buffer3.prototype.readUInt8 = function readUInt8(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 1, this.length);
      return this[offset];
    };
    Buffer3.prototype.readUint16LE = Buffer3.prototype.readUInt16LE = function readUInt16LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      return this[offset] | this[offset + 1] << 8;
    };
    Buffer3.prototype.readUint16BE = Buffer3.prototype.readUInt16BE = function readUInt16BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      return this[offset] << 8 | this[offset + 1];
    };
    Buffer3.prototype.readUint32LE = Buffer3.prototype.readUInt32LE = function readUInt32LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return (this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16) + this[offset + 3] * 16777216;
    };
    Buffer3.prototype.readUint32BE = Buffer3.prototype.readUInt32BE = function readUInt32BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return this[offset] * 16777216 + (this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3]);
    };
    Buffer3.prototype.readBigUInt64LE = defineBigIntMethod(function readBigUInt64LE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const lo = first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24;
      const hi = this[++offset] + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + last * 2 ** 24;
      return BigInt(lo) + (BigInt(hi) << BigInt(32));
    });
    Buffer3.prototype.readBigUInt64BE = defineBigIntMethod(function readBigUInt64BE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const hi = first * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
      const lo = this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last;
      return (BigInt(hi) << BigInt(32)) + BigInt(lo);
    });
    Buffer3.prototype.readIntLE = function readIntLE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) checkOffset(offset, byteLength2, this.length);
      let val = this[offset];
      let mul = 1;
      let i = 0;
      while (++i < byteLength2 && (mul *= 256)) {
        val += this[offset + i] * mul;
      }
      mul *= 128;
      if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
      return val;
    };
    Buffer3.prototype.readIntBE = function readIntBE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) checkOffset(offset, byteLength2, this.length);
      let i = byteLength2;
      let mul = 1;
      let val = this[offset + --i];
      while (i > 0 && (mul *= 256)) {
        val += this[offset + --i] * mul;
      }
      mul *= 128;
      if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
      return val;
    };
    Buffer3.prototype.readInt8 = function readInt8(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 1, this.length);
      if (!(this[offset] & 128)) return this[offset];
      return (255 - this[offset] + 1) * -1;
    };
    Buffer3.prototype.readInt16LE = function readInt16LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      const val = this[offset] | this[offset + 1] << 8;
      return val & 32768 ? val | 4294901760 : val;
    };
    Buffer3.prototype.readInt16BE = function readInt16BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      const val = this[offset + 1] | this[offset] << 8;
      return val & 32768 ? val | 4294901760 : val;
    };
    Buffer3.prototype.readInt32LE = function readInt32LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16 | this[offset + 3] << 24;
    };
    Buffer3.prototype.readInt32BE = function readInt32BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return this[offset] << 24 | this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3];
    };
    Buffer3.prototype.readBigInt64LE = defineBigIntMethod(function readBigInt64LE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const val = this[offset + 4] + this[offset + 5] * 2 ** 8 + this[offset + 6] * 2 ** 16 + (last << 24);
      return (BigInt(val) << BigInt(32)) + BigInt(first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24);
    });
    Buffer3.prototype.readBigInt64BE = defineBigIntMethod(function readBigInt64BE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const val = (first << 24) + // Overflow
      this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
      return (BigInt(val) << BigInt(32)) + BigInt(this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last);
    });
    Buffer3.prototype.readFloatLE = function readFloatLE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return ieee754.read(this, offset, true, 23, 4);
    };
    Buffer3.prototype.readFloatBE = function readFloatBE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return ieee754.read(this, offset, false, 23, 4);
    };
    Buffer3.prototype.readDoubleLE = function readDoubleLE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 8, this.length);
      return ieee754.read(this, offset, true, 52, 8);
    };
    Buffer3.prototype.readDoubleBE = function readDoubleBE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 8, this.length);
      return ieee754.read(this, offset, false, 52, 8);
    };
    function checkInt(buf, value, offset, ext, max, min) {
      if (!Buffer3.isBuffer(buf)) throw new TypeError('"buffer" argument must be a Buffer instance');
      if (value > max || value < min) throw new RangeError('"value" argument is out of bounds');
      if (offset + ext > buf.length) throw new RangeError("Index out of range");
    }
    Buffer3.prototype.writeUintLE = Buffer3.prototype.writeUIntLE = function writeUIntLE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) {
        const maxBytes = Math.pow(2, 8 * byteLength2) - 1;
        checkInt(this, value, offset, byteLength2, maxBytes, 0);
      }
      let mul = 1;
      let i = 0;
      this[offset] = value & 255;
      while (++i < byteLength2 && (mul *= 256)) {
        this[offset + i] = value / mul & 255;
      }
      return offset + byteLength2;
    };
    Buffer3.prototype.writeUintBE = Buffer3.prototype.writeUIntBE = function writeUIntBE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) {
        const maxBytes = Math.pow(2, 8 * byteLength2) - 1;
        checkInt(this, value, offset, byteLength2, maxBytes, 0);
      }
      let i = byteLength2 - 1;
      let mul = 1;
      this[offset + i] = value & 255;
      while (--i >= 0 && (mul *= 256)) {
        this[offset + i] = value / mul & 255;
      }
      return offset + byteLength2;
    };
    Buffer3.prototype.writeUint8 = Buffer3.prototype.writeUInt8 = function writeUInt8(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 1, 255, 0);
      this[offset] = value & 255;
      return offset + 1;
    };
    Buffer3.prototype.writeUint16LE = Buffer3.prototype.writeUInt16LE = function writeUInt16LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
      this[offset] = value & 255;
      this[offset + 1] = value >>> 8;
      return offset + 2;
    };
    Buffer3.prototype.writeUint16BE = Buffer3.prototype.writeUInt16BE = function writeUInt16BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
      this[offset] = value >>> 8;
      this[offset + 1] = value & 255;
      return offset + 2;
    };
    Buffer3.prototype.writeUint32LE = Buffer3.prototype.writeUInt32LE = function writeUInt32LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
      this[offset + 3] = value >>> 24;
      this[offset + 2] = value >>> 16;
      this[offset + 1] = value >>> 8;
      this[offset] = value & 255;
      return offset + 4;
    };
    Buffer3.prototype.writeUint32BE = Buffer3.prototype.writeUInt32BE = function writeUInt32BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
      this[offset] = value >>> 24;
      this[offset + 1] = value >>> 16;
      this[offset + 2] = value >>> 8;
      this[offset + 3] = value & 255;
      return offset + 4;
    };
    function wrtBigUInt64LE(buf, value, offset, min, max) {
      checkIntBI(value, min, max, buf, offset, 7);
      let lo = Number(value & BigInt(4294967295));
      buf[offset++] = lo;
      lo = lo >> 8;
      buf[offset++] = lo;
      lo = lo >> 8;
      buf[offset++] = lo;
      lo = lo >> 8;
      buf[offset++] = lo;
      let hi = Number(value >> BigInt(32) & BigInt(4294967295));
      buf[offset++] = hi;
      hi = hi >> 8;
      buf[offset++] = hi;
      hi = hi >> 8;
      buf[offset++] = hi;
      hi = hi >> 8;
      buf[offset++] = hi;
      return offset;
    }
    function wrtBigUInt64BE(buf, value, offset, min, max) {
      checkIntBI(value, min, max, buf, offset, 7);
      let lo = Number(value & BigInt(4294967295));
      buf[offset + 7] = lo;
      lo = lo >> 8;
      buf[offset + 6] = lo;
      lo = lo >> 8;
      buf[offset + 5] = lo;
      lo = lo >> 8;
      buf[offset + 4] = lo;
      let hi = Number(value >> BigInt(32) & BigInt(4294967295));
      buf[offset + 3] = hi;
      hi = hi >> 8;
      buf[offset + 2] = hi;
      hi = hi >> 8;
      buf[offset + 1] = hi;
      hi = hi >> 8;
      buf[offset] = hi;
      return offset + 8;
    }
    Buffer3.prototype.writeBigUInt64LE = defineBigIntMethod(function writeBigUInt64LE(value, offset = 0) {
      return wrtBigUInt64LE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
    });
    Buffer3.prototype.writeBigUInt64BE = defineBigIntMethod(function writeBigUInt64BE(value, offset = 0) {
      return wrtBigUInt64BE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
    });
    Buffer3.prototype.writeIntLE = function writeIntLE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        const limit = Math.pow(2, 8 * byteLength2 - 1);
        checkInt(this, value, offset, byteLength2, limit - 1, -limit);
      }
      let i = 0;
      let mul = 1;
      let sub = 0;
      this[offset] = value & 255;
      while (++i < byteLength2 && (mul *= 256)) {
        if (value < 0 && sub === 0 && this[offset + i - 1] !== 0) {
          sub = 1;
        }
        this[offset + i] = (value / mul >> 0) - sub & 255;
      }
      return offset + byteLength2;
    };
    Buffer3.prototype.writeIntBE = function writeIntBE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        const limit = Math.pow(2, 8 * byteLength2 - 1);
        checkInt(this, value, offset, byteLength2, limit - 1, -limit);
      }
      let i = byteLength2 - 1;
      let mul = 1;
      let sub = 0;
      this[offset + i] = value & 255;
      while (--i >= 0 && (mul *= 256)) {
        if (value < 0 && sub === 0 && this[offset + i + 1] !== 0) {
          sub = 1;
        }
        this[offset + i] = (value / mul >> 0) - sub & 255;
      }
      return offset + byteLength2;
    };
    Buffer3.prototype.writeInt8 = function writeInt8(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 1, 127, -128);
      if (value < 0) value = 255 + value + 1;
      this[offset] = value & 255;
      return offset + 1;
    };
    Buffer3.prototype.writeInt16LE = function writeInt16LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
      this[offset] = value & 255;
      this[offset + 1] = value >>> 8;
      return offset + 2;
    };
    Buffer3.prototype.writeInt16BE = function writeInt16BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
      this[offset] = value >>> 8;
      this[offset + 1] = value & 255;
      return offset + 2;
    };
    Buffer3.prototype.writeInt32LE = function writeInt32LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
      this[offset] = value & 255;
      this[offset + 1] = value >>> 8;
      this[offset + 2] = value >>> 16;
      this[offset + 3] = value >>> 24;
      return offset + 4;
    };
    Buffer3.prototype.writeInt32BE = function writeInt32BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
      if (value < 0) value = 4294967295 + value + 1;
      this[offset] = value >>> 24;
      this[offset + 1] = value >>> 16;
      this[offset + 2] = value >>> 8;
      this[offset + 3] = value & 255;
      return offset + 4;
    };
    Buffer3.prototype.writeBigInt64LE = defineBigIntMethod(function writeBigInt64LE(value, offset = 0) {
      return wrtBigUInt64LE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    });
    Buffer3.prototype.writeBigInt64BE = defineBigIntMethod(function writeBigInt64BE(value, offset = 0) {
      return wrtBigUInt64BE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    });
    function checkIEEE754(buf, value, offset, ext, max, min) {
      if (offset + ext > buf.length) throw new RangeError("Index out of range");
      if (offset < 0) throw new RangeError("Index out of range");
    }
    function writeFloat(buf, value, offset, littleEndian, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        checkIEEE754(buf, value, offset, 4, 34028234663852886e22, -34028234663852886e22);
      }
      ieee754.write(buf, value, offset, littleEndian, 23, 4);
      return offset + 4;
    }
    Buffer3.prototype.writeFloatLE = function writeFloatLE(value, offset, noAssert) {
      return writeFloat(this, value, offset, true, noAssert);
    };
    Buffer3.prototype.writeFloatBE = function writeFloatBE(value, offset, noAssert) {
      return writeFloat(this, value, offset, false, noAssert);
    };
    function writeDouble(buf, value, offset, littleEndian, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        checkIEEE754(buf, value, offset, 8, 17976931348623157e292, -17976931348623157e292);
      }
      ieee754.write(buf, value, offset, littleEndian, 52, 8);
      return offset + 8;
    }
    Buffer3.prototype.writeDoubleLE = function writeDoubleLE(value, offset, noAssert) {
      return writeDouble(this, value, offset, true, noAssert);
    };
    Buffer3.prototype.writeDoubleBE = function writeDoubleBE(value, offset, noAssert) {
      return writeDouble(this, value, offset, false, noAssert);
    };
    Buffer3.prototype.copy = function copy(target, targetStart, start, end) {
      if (!Buffer3.isBuffer(target)) throw new TypeError("argument should be a Buffer");
      if (!start) start = 0;
      if (!end && end !== 0) end = this.length;
      if (targetStart >= target.length) targetStart = target.length;
      if (!targetStart) targetStart = 0;
      if (end > 0 && end < start) end = start;
      if (end === start) return 0;
      if (target.length === 0 || this.length === 0) return 0;
      if (targetStart < 0) {
        throw new RangeError("targetStart out of bounds");
      }
      if (start < 0 || start >= this.length) throw new RangeError("Index out of range");
      if (end < 0) throw new RangeError("sourceEnd out of bounds");
      if (end > this.length) end = this.length;
      if (target.length - targetStart < end - start) {
        end = target.length - targetStart + start;
      }
      const len = end - start;
      if (this === target && typeof Uint8Array.prototype.copyWithin === "function") {
        this.copyWithin(targetStart, start, end);
      } else {
        Uint8Array.prototype.set.call(
          target,
          this.subarray(start, end),
          targetStart
        );
      }
      return len;
    };
    Buffer3.prototype.fill = function fill(val, start, end, encoding) {
      if (typeof val === "string") {
        if (typeof start === "string") {
          encoding = start;
          start = 0;
          end = this.length;
        } else if (typeof end === "string") {
          encoding = end;
          end = this.length;
        }
        if (encoding !== void 0 && typeof encoding !== "string") {
          throw new TypeError("encoding must be a string");
        }
        if (typeof encoding === "string" && !Buffer3.isEncoding(encoding)) {
          throw new TypeError("Unknown encoding: " + encoding);
        }
        if (val.length === 1) {
          const code = val.charCodeAt(0);
          if (encoding === "utf8" && code < 128 || encoding === "latin1") {
            val = code;
          }
        }
      } else if (typeof val === "number") {
        val = val & 255;
      } else if (typeof val === "boolean") {
        val = Number(val);
      }
      if (start < 0 || this.length < start || this.length < end) {
        throw new RangeError("Out of range index");
      }
      if (end <= start) {
        return this;
      }
      start = start >>> 0;
      end = end === void 0 ? this.length : end >>> 0;
      if (!val) val = 0;
      let i;
      if (typeof val === "number") {
        for (i = start; i < end; ++i) {
          this[i] = val;
        }
      } else {
        const bytes = Buffer3.isBuffer(val) ? val : Buffer3.from(val, encoding);
        const len = bytes.length;
        if (len === 0) {
          throw new TypeError('The value "' + val + '" is invalid for argument "value"');
        }
        for (i = 0; i < end - start; ++i) {
          this[i + start] = bytes[i % len];
        }
      }
      return this;
    };
    var errors = {};
    function E4(sym, getMessage, Base) {
      errors[sym] = class NodeError extends Base {
        constructor() {
          super();
          Object.defineProperty(this, "message", {
            value: getMessage.apply(this, arguments),
            writable: true,
            configurable: true
          });
          this.name = `${this.name} [${sym}]`;
          this.stack;
          delete this.name;
        }
        get code() {
          return sym;
        }
        set code(value) {
          Object.defineProperty(this, "code", {
            configurable: true,
            enumerable: true,
            value,
            writable: true
          });
        }
        toString() {
          return `${this.name} [${sym}]: ${this.message}`;
        }
      };
    }
    E4(
      "ERR_BUFFER_OUT_OF_BOUNDS",
      function(name) {
        if (name) {
          return `${name} is outside of buffer bounds`;
        }
        return "Attempt to access memory outside buffer bounds";
      },
      RangeError
    );
    E4(
      "ERR_INVALID_ARG_TYPE",
      function(name, actual) {
        return `The "${name}" argument must be of type number. Received type ${typeof actual}`;
      },
      TypeError
    );
    E4(
      "ERR_OUT_OF_RANGE",
      function(str, range, input) {
        let msg = `The value of "${str}" is out of range.`;
        let received = input;
        if (Number.isInteger(input) && Math.abs(input) > 2 ** 32) {
          received = addNumericalSeparator(String(input));
        } else if (typeof input === "bigint") {
          received = String(input);
          if (input > BigInt(2) ** BigInt(32) || input < -(BigInt(2) ** BigInt(32))) {
            received = addNumericalSeparator(received);
          }
          received += "n";
        }
        msg += ` It must be ${range}. Received ${received}`;
        return msg;
      },
      RangeError
    );
    function addNumericalSeparator(val) {
      let res = "";
      let i = val.length;
      const start = val[0] === "-" ? 1 : 0;
      for (; i >= start + 4; i -= 3) {
        res = `_${val.slice(i - 3, i)}${res}`;
      }
      return `${val.slice(0, i)}${res}`;
    }
    function checkBounds(buf, offset, byteLength2) {
      validateNumber(offset, "offset");
      if (buf[offset] === void 0 || buf[offset + byteLength2] === void 0) {
        boundsError(offset, buf.length - (byteLength2 + 1));
      }
    }
    function checkIntBI(value, min, max, buf, offset, byteLength2) {
      if (value > max || value < min) {
        const n2 = typeof min === "bigint" ? "n" : "";
        let range;
        if (byteLength2 > 3) {
          if (min === 0 || min === BigInt(0)) {
            range = `>= 0${n2} and < 2${n2} ** ${(byteLength2 + 1) * 8}${n2}`;
          } else {
            range = `>= -(2${n2} ** ${(byteLength2 + 1) * 8 - 1}${n2}) and < 2 ** ${(byteLength2 + 1) * 8 - 1}${n2}`;
          }
        } else {
          range = `>= ${min}${n2} and <= ${max}${n2}`;
        }
        throw new errors.ERR_OUT_OF_RANGE("value", range, value);
      }
      checkBounds(buf, offset, byteLength2);
    }
    function validateNumber(value, name) {
      if (typeof value !== "number") {
        throw new errors.ERR_INVALID_ARG_TYPE(name, "number", value);
      }
    }
    function boundsError(value, length, type) {
      if (Math.floor(value) !== value) {
        validateNumber(value, type);
        throw new errors.ERR_OUT_OF_RANGE(type || "offset", "an integer", value);
      }
      if (length < 0) {
        throw new errors.ERR_BUFFER_OUT_OF_BOUNDS();
      }
      throw new errors.ERR_OUT_OF_RANGE(
        type || "offset",
        `>= ${type ? 1 : 0} and <= ${length}`,
        value
      );
    }
    var INVALID_BASE64_RE = /[^+/0-9A-Za-z-_]/g;
    function base64clean(str) {
      str = str.split("=")[0];
      str = str.trim().replace(INVALID_BASE64_RE, "");
      if (str.length < 2) return "";
      while (str.length % 4 !== 0) {
        str = str + "=";
      }
      return str;
    }
    function utf8ToBytes(string, units) {
      units = units || Infinity;
      let codePoint;
      const length = string.length;
      let leadSurrogate = null;
      const bytes = [];
      for (let i = 0; i < length; ++i) {
        codePoint = string.charCodeAt(i);
        if (codePoint > 55295 && codePoint < 57344) {
          if (!leadSurrogate) {
            if (codePoint > 56319) {
              if ((units -= 3) > -1) bytes.push(239, 191, 189);
              continue;
            } else if (i + 1 === length) {
              if ((units -= 3) > -1) bytes.push(239, 191, 189);
              continue;
            }
            leadSurrogate = codePoint;
            continue;
          }
          if (codePoint < 56320) {
            if ((units -= 3) > -1) bytes.push(239, 191, 189);
            leadSurrogate = codePoint;
            continue;
          }
          codePoint = (leadSurrogate - 55296 << 10 | codePoint - 56320) + 65536;
        } else if (leadSurrogate) {
          if ((units -= 3) > -1) bytes.push(239, 191, 189);
        }
        leadSurrogate = null;
        if (codePoint < 128) {
          if ((units -= 1) < 0) break;
          bytes.push(codePoint);
        } else if (codePoint < 2048) {
          if ((units -= 2) < 0) break;
          bytes.push(
            codePoint >> 6 | 192,
            codePoint & 63 | 128
          );
        } else if (codePoint < 65536) {
          if ((units -= 3) < 0) break;
          bytes.push(
            codePoint >> 12 | 224,
            codePoint >> 6 & 63 | 128,
            codePoint & 63 | 128
          );
        } else if (codePoint < 1114112) {
          if ((units -= 4) < 0) break;
          bytes.push(
            codePoint >> 18 | 240,
            codePoint >> 12 & 63 | 128,
            codePoint >> 6 & 63 | 128,
            codePoint & 63 | 128
          );
        } else {
          throw new Error("Invalid code point");
        }
      }
      return bytes;
    }
    function asciiToBytes(str) {
      const byteArray = [];
      for (let i = 0; i < str.length; ++i) {
        byteArray.push(str.charCodeAt(i) & 255);
      }
      return byteArray;
    }
    function utf16leToBytes(str, units) {
      let c4, hi, lo;
      const byteArray = [];
      for (let i = 0; i < str.length; ++i) {
        if ((units -= 2) < 0) break;
        c4 = str.charCodeAt(i);
        hi = c4 >> 8;
        lo = c4 % 256;
        byteArray.push(lo);
        byteArray.push(hi);
      }
      return byteArray;
    }
    function base64ToBytes(str) {
      return base642.toByteArray(base64clean(str));
    }
    function blitBuffer(src, dst, offset, length) {
      let i;
      for (i = 0; i < length; ++i) {
        if (i + offset >= dst.length || i >= src.length) break;
        dst[i + offset] = src[i];
      }
      return i;
    }
    function isInstance(obj, type) {
      return obj instanceof type || obj != null && obj.constructor != null && obj.constructor.name != null && obj.constructor.name === type.name;
    }
    function numberIsNaN(obj) {
      return obj !== obj;
    }
    var hexSliceLookupTable = (function() {
      const alphabet = "0123456789abcdef";
      const table = new Array(256);
      for (let i = 0; i < 16; ++i) {
        const i16 = i * 16;
        for (let j3 = 0; j3 < 16; ++j3) {
          table[i16 + j3] = alphabet[i] + alphabet[j3];
        }
      }
      return table;
    })();
    function defineBigIntMethod(fn) {
      return typeof BigInt === "undefined" ? BufferBigIntNotDefined : fn;
    }
    function BufferBigIntNotDefined() {
      throw new Error("BigInt not supported");
    }
  }
});

// Mobile/src/buffer-inject.mjs
var import_buffer;
var init_buffer_inject = __esm({
  "Mobile/src/buffer-inject.mjs"() {
    import_buffer = __toESM(require_buffer(), 1);
  }
});

// Sources/story-data.js
var require_story_data = __commonJS({
  "Sources/story-data.js"(exports, module) {
    init_buffer_inject();
    (function(root2, factory) {
      const api = factory();
      if (typeof module === "object") module.exports = api;
      else root2.StoryData = api;
    })(typeof globalThis !== "undefined" ? globalThis : exports, function() {
      "use strict";
      const imagePattern = /^data:image\/(png|jpeg|webp|gif);base64,[a-zA-Z0-9+/=]+$/;
      function validateIllustrations(value) {
        if (value === void 0) return;
        if (!value || typeof value !== "object" || Array.isArray(value) || Object.keys(value).length > 200 || JSON.stringify(value).length > 8e6) throw Error("Illustrations de sc\xE8nes invalides ou trop volumineuses.");
        for (const [id, image] of Object.entries(value)) if (!/^[A-Za-z][A-Za-z0-9_-]{0,24}$/.test(id) || !image || typeof image.src !== "string" || !imagePattern.test(image.src) || typeof image.alt !== "string" || image.alt.length > 1e3) throw Error("Illustration de sc\xE8ne invalide.");
      }
      function assetName(id, image) {
        validateIllustrations({ [id]: image });
        const type = image.src.slice(11, image.src.indexOf(";"));
        return "public/media/illustration-" + id + "." + (type === "jpeg" ? "jpg" : type);
      }
      function assets(project) {
        validateIllustrations(project.sceneIllustrations);
        return Object.fromEntries(Object.entries(project.sceneIllustrations || {}).filter(([id]) => project.scenes.some((s) => s.id === id)).map(([id, image]) => [assetName(id, image), image]));
      }
      function toHistory(project) {
        validateIllustrations(project.sceneIllustrations);
        const rule = (choice) => Object.fromEntries(["ajout", "besoin"].filter((key) => choice[key]?.trim()).map((key) => [key, choice[key].trim()]));
        const objets = [...new Set(project.scenes.flatMap((scene) => scene.choices.flatMap((choice) => Object.values(rule(choice)))))];
        return { version: 1, titre: project.submission?.titre || project.name, depart: project.scenes.find((scene) => scene.type === "debut")?.id || project.scenes[0].id, objets, scenes: Object.fromEntries(project.scenes.map((scene) => [scene.id, { titre: scene.title, texte: scene.text, fin: scene.type === "fin", ...project.sceneIllustrations?.[scene.id] ? { illustration: { src: assetName(scene.id, project.sceneIllustrations[scene.id]).slice(7), alt: project.sceneIllustrations[scene.id].alt } } : {}, choix: Object.fromEntries(scene.choices.map((choice, index) => ["choix" + (index + 1), { label: choice.label, destination: choice.target, effetNarratif: choice.effect, ...rule(choice) }])) }])) };
      }
      function notebookImages(doc2) {
        const images = [];
        function visit(node) {
          if (node?.type === "image" && imagePattern.test(node.attrs?.src || "")) images.push({ src: node.attrs.src, alt: String(node.attrs.alt || "Illustration de mon r\xE9cit").slice(0, 1e3) });
          (node?.content || []).forEach(visit);
        }
        visit(doc2);
        return images;
      }
      return { toHistory, validateIllustrations, notebookImages, assetName, assets };
    });
  }
});

// Mobile/node_modules/ini/lib/ini.js
var require_ini = __commonJS({
  "Mobile/node_modules/ini/lib/ini.js"(exports, module) {
    init_buffer_inject();
    var { hasOwnProperty } = Object.prototype;
    var encode = (obj, opt = {}) => {
      if (typeof opt === "string") {
        opt = { section: opt };
      }
      opt.align = opt.align === true;
      opt.newline = opt.newline === true;
      opt.sort = opt.sort === true;
      opt.whitespace = opt.whitespace === true || opt.align === true;
      opt.platform = opt.platform || typeof process !== "undefined" && process.platform;
      opt.bracketedArray = opt.bracketedArray !== false;
      const eol2 = opt.platform === "win32" ? "\r\n" : "\n";
      const separator = opt.whitespace ? " = " : "=";
      const children = [];
      const keys = opt.sort ? Object.keys(obj).sort() : Object.keys(obj);
      let padToChars = 0;
      if (opt.align) {
        padToChars = safe(
          keys.filter((k2) => obj[k2] === null || Array.isArray(obj[k2]) || typeof obj[k2] !== "object").map((k2) => Array.isArray(obj[k2]) ? `${k2}[]` : k2).concat([""]).reduce((a, b3) => safe(a).length >= safe(b3).length ? a : b3)
        ).length;
      }
      let out = "";
      const arraySuffix = opt.bracketedArray ? "[]" : "";
      for (const k2 of keys) {
        const val = obj[k2];
        if (val && Array.isArray(val)) {
          for (const item of val) {
            out += safe(`${k2}${arraySuffix}`).padEnd(padToChars, " ") + separator + safe(item) + eol2;
          }
        } else if (val && typeof val === "object") {
          children.push(k2);
        } else {
          out += safe(k2).padEnd(padToChars, " ") + separator + safe(val) + eol2;
        }
      }
      if (opt.section && out.length) {
        out = "[" + safe(opt.section) + "]" + (opt.newline ? eol2 + eol2 : eol2) + out;
      }
      for (const k2 of children) {
        const nk = splitSections(k2, ".").join("\\.");
        const section = (opt.section ? opt.section + "." : "") + nk;
        const child = encode(obj[k2], {
          ...opt,
          section
        });
        if (out.length && child.length) {
          out += eol2;
        }
        out += child;
      }
      return out;
    };
    function splitSections(str, separator) {
      var lastMatchIndex = 0;
      var lastSeparatorIndex = 0;
      var nextIndex = 0;
      var sections = [];
      do {
        nextIndex = str.indexOf(separator, lastMatchIndex);
        if (nextIndex !== -1) {
          lastMatchIndex = nextIndex + separator.length;
          if (nextIndex > 0 && str[nextIndex - 1] === "\\") {
            continue;
          }
          sections.push(str.slice(lastSeparatorIndex, nextIndex));
          lastSeparatorIndex = nextIndex + separator.length;
        }
      } while (nextIndex !== -1);
      sections.push(str.slice(lastSeparatorIndex));
      return sections;
    }
    var decode = (str, opt = {}) => {
      opt.bracketedArray = opt.bracketedArray !== false;
      const out = /* @__PURE__ */ Object.create(null);
      let p2 = out;
      let section = null;
      const re2 = /^\[([^\]]*)\]\s*$|^([^=]+)(=(.*))?$/i;
      const lines = str.split(/[\r\n]+/g);
      const duplicates = {};
      for (const line of lines) {
        if (!line || line.match(/^\s*[;#]/) || line.match(/^\s*$/)) {
          continue;
        }
        const match = line.match(re2);
        if (!match) {
          continue;
        }
        if (match[1] !== void 0) {
          section = unsafe(match[1]);
          if (section === "__proto__") {
            p2 = /* @__PURE__ */ Object.create(null);
            continue;
          }
          p2 = out[section] = out[section] || /* @__PURE__ */ Object.create(null);
          continue;
        }
        const keyRaw = unsafe(match[2]);
        let isArray;
        if (opt.bracketedArray) {
          isArray = keyRaw.length > 2 && keyRaw.slice(-2) === "[]";
        } else {
          duplicates[keyRaw] = (duplicates?.[keyRaw] || 0) + 1;
          isArray = duplicates[keyRaw] > 1;
        }
        const key = isArray ? keyRaw.slice(0, -2) : keyRaw;
        if (key === "__proto__") {
          continue;
        }
        const valueRaw = match[3] ? unsafe(match[4]) : true;
        const value = valueRaw === "true" || valueRaw === "false" || valueRaw === "null" ? JSON.parse(valueRaw) : valueRaw;
        if (isArray) {
          if (!hasOwnProperty.call(p2, key)) {
            p2[key] = [];
          } else if (!Array.isArray(p2[key])) {
            p2[key] = [p2[key]];
          }
        }
        if (Array.isArray(p2[key])) {
          p2[key].push(value);
        } else {
          p2[key] = value;
        }
      }
      const remove = [];
      for (const k2 of Object.keys(out)) {
        if (!hasOwnProperty.call(out, k2) || typeof out[k2] !== "object" || Array.isArray(out[k2])) {
          continue;
        }
        const parts = splitSections(k2, ".");
        p2 = out;
        const l2 = parts.pop();
        const nl = l2.replace(/\\\./g, ".");
        for (const part of parts) {
          if (part === "__proto__") {
            continue;
          }
          if (!hasOwnProperty.call(p2, part) || typeof p2[part] !== "object") {
            p2[part] = /* @__PURE__ */ Object.create(null);
          }
          p2 = p2[part];
        }
        if (p2 === out && nl === l2) {
          continue;
        }
        p2[nl] = out[k2];
        remove.push(k2);
      }
      for (const del of remove) {
        delete out[del];
      }
      return out;
    };
    var isQuoted = (val) => {
      return val.startsWith('"') && val.endsWith('"') || val.startsWith("'") && val.endsWith("'");
    };
    var safe = (val) => {
      if (typeof val !== "string" || val.match(/[=\r\n]/) || val.match(/^\[/) || val.length > 1 && isQuoted(val) || val !== val.trim()) {
        return JSON.stringify(val);
      }
      return val.split(";").join("\\;").split("#").join("\\#");
    };
    var unsafe = (val) => {
      val = (val || "").trim();
      if (isQuoted(val)) {
        if (val.charAt(0) === "'") {
          val = val.slice(1, -1);
        }
        try {
          val = JSON.parse(val);
        } catch {
        }
      } else {
        let esc = false;
        let unesc = "";
        for (let i = 0, l2 = val.length; i < l2; i++) {
          const c4 = val.charAt(i);
          if (esc) {
            if ("\\;#".indexOf(c4) !== -1) {
              unesc += c4;
            } else {
              unesc += "\\" + c4;
            }
            esc = false;
          } else if (";#".indexOf(c4) !== -1) {
            break;
          } else if (c4 === "\\") {
            esc = true;
          } else {
            unesc += c4;
          }
        }
        if (esc) {
          unesc += "\\";
        }
        return unesc.trim();
      }
      return val;
    };
    module.exports = {
      parse: decode,
      decode,
      stringify: encode,
      encode,
      safe,
      unsafe
    };
  }
});

// Mobile/src/php-worker.mjs
init_buffer_inject();

// Mobile/src/runtime-redirect.mjs
init_buffer_inject();
function projectRedirect(value, info) {
  const base = new URL(info.baseUrl), current = new URL(base.href.replace(/\/$/, "") + info.path), target = new URL(value, current);
  if (target.origin !== base.origin) return value;
  if (!target.pathname.startsWith(base.pathname)) target.pathname = base.pathname + target.pathname.replace(/^\//, "");
  return target.href;
}

// Mobile/src/php-worker.mjs
var import_story_data = __toESM(require_story_data(), 1);

// Mobile/node_modules/@php-wasm/universal/index.js
init_buffer_inject();

// Mobile/node_modules/@php-wasm/logger/index.js
init_buffer_inject();
var v = "playground-log";
var d = (e, ...r) => {
  T.dispatchEvent(
    new CustomEvent(v, {
      detail: {
        log: e,
        args: r
      }
    })
  );
};
var E = (e, ...r) => {
  switch (typeof e.message == "string" ? Reflect.set(e, "message", c(e.message)) : e.message.message && typeof e.message.message == "string" && Reflect.set(
    e.message,
    "message",
    c(e.message.message)
  ), e.severity) {
    case o.Debug:
      console.debug(e.message, ...r);
      break;
    case o.Info:
      console.info(e.message, ...r);
      break;
    case o.Warn:
      console.warn(e.message, ...r);
      break;
    case o.Error:
      console.error(e.message, ...r);
      break;
    case o.Fatal:
      console.error(e.message, ...r);
      break;
    default:
      console.log(e.message, ...r);
  }
};
var w = (e) => e instanceof Error ? [e.message, e.stack].join(`
`) : JSON.stringify(e, null, 2);
var g = [];
var f = (e) => {
  g.push(e);
};
var l = (e) => {
  if (e.raw === true)
    f(e.message);
  else {
    const r = M(
      typeof e.message == "object" ? w(e.message) : e.message,
      e.severity,
      e.prefix ?? n.JS
    );
    f(r);
  }
};
var o = {
  Fatal: { name: "fatal", level: 0 },
  Error: { name: "error", level: 1 },
  Warn: { name: "warn", level: 2 },
  Log: { name: "log", level: 3 },
  Info: { name: "info", level: 4 },
  Debug: { name: "debug", level: 5 }
};
var n = {
  WASM: "Wasm Crash",
  PHP: "PHP",
  JS: "JavaScript"
};
var b = class extends EventTarget {
  // constructor
  constructor(r = []) {
    super(), this.fatalErrorEvent = "playground-fatal-error", this.severity = o.Info, this.handlers = r;
  }
  /**
   * Get all logs.
   * @returns string[]
   */
  getLogs() {
    return this.handlers.includes(l) ? [...g] : (this.error(`Logs aren't stored because the logToMemory handler isn't registered.
				If you're using a custom logger instance, make sure to register logToMemory handler.
			`), []);
  }
  /**
   * Log message with severity.
   *
   * @param log Log
   * @param args any
   */
  logMessage(r, ...t) {
    const s = {
      ...r,
      severity: r.severity ?? o.Log
    };
    for (const a of this.handlers)
      s.severity.level <= this.severity.level && a(s, ...t);
  }
  /**
   * Filter message based on severity
   * @param severity LogSeverity
   */
  setSeverityFilterLevel(r) {
    this.severity = r;
  }
  /**
   * Log message
   *
   * @param message any
   * @param args any
   */
  log(r, ...t) {
    this.logMessage(
      {
        message: r,
        severity: o.Log,
        prefix: n.JS,
        raw: false
      },
      ...t
    );
  }
  /**
   * Log debug message
   *
   * @param message any
   * @param args any
   */
  debug(r, ...t) {
    this.logMessage(
      {
        message: r,
        severity: o.Debug,
        prefix: n.JS,
        raw: false
      },
      ...t
    );
  }
  /**
   * Log info message
   *
   * @param message any
   * @param args any
   */
  info(r, ...t) {
    this.logMessage(
      {
        message: r,
        severity: o.Info,
        prefix: n.JS,
        raw: false
      },
      ...t
    );
  }
  /**
   * Log warning message
   *
   * @param message any
   * @param args any
   */
  warn(r, ...t) {
    this.logMessage(
      {
        message: r,
        severity: o.Warn,
        prefix: n.JS,
        raw: false
      },
      ...t
    );
  }
  /**
   * Log error message
   *
   * @param message any
   * @param args any
   */
  error(r, ...t) {
    this.logMessage(
      {
        message: r,
        severity: o.Error,
        prefix: n.JS,
        raw: false
      },
      ...t
    );
  }
};
var P = () => {
  try {
    if (false)
      return [l, d];
  } catch {
  }
  return [l, E, d];
};
var T = new b(P());
var c = (e) => e.replace(/\t/g, "");
var M = (e, r, t) => {
  const s = /* @__PURE__ */ new Date(), a = new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    timeZone: "UTC"
  }).format(s).replace(/ /g, "-"), y2 = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "UTC",
    timeZoneName: "short"
  }).format(s), p2 = a + " " + y2;
  return e = c(e), `[${p2}] ${t} ${r.name}: ${e}`;
};

// Mobile/node_modules/@php-wasm/util/index.js
init_buffer_inject();
var w2 = /* @__PURE__ */ Symbol("SleepFinished");
function p(i) {
  return new Promise((e) => {
    setTimeout(() => e(w2), i);
  });
}
var b2 = class extends Error {
  constructor() {
    super("Acquiring lock timed out");
  }
};
var v2 = class {
  constructor({ concurrency: e, timeout: t }) {
    this._running = 0, this.concurrency = e, this.timeout = t, this.queue = [];
  }
  get remaining() {
    return this.concurrency - this.running;
  }
  get running() {
    return this._running;
  }
  async acquire() {
    if (this._running >= this.concurrency) {
      const t = new Promise((r) => {
        this.queue.push(r);
      });
      if (this.timeout !== void 0) {
        const r = this.queue.at(-1);
        if (await Promise.race([
          t,
          p(this.timeout)
        ]) === w2)
          throw this.queue.splice(this.queue.indexOf(r), 1), new b2();
      } else
        await t;
    }
    this._running++;
    let e = false;
    return () => {
      e || (e = true, this._running--, this.queue.length > 0 && this.queue.shift()());
    };
  }
  async run(e) {
    const t = await this.acquire();
    try {
      return await e();
    } finally {
      t();
    }
  }
};
function m(...i) {
  function e(o2) {
    return o2.substring(o2.length - 1) === "/";
  }
  let t = i.join("/");
  const r = t[0] === "/", s = e(t);
  return t = c2(t), !t && !r && (t = "."), t && s && !e(t) && (t += "/"), t;
}
function I(i, e) {
  if (i.includes("\0") || e.includes("\0"))
    return;
  const t = c2(e);
  if (!t)
    return;
  const r = c2(
    i.startsWith("/") ? i : m(t, i)
  );
  if (!(r === t || !P2(t, r)))
    return r;
}
function W(i) {
  if (i === "/")
    return "/";
  i = c2(i);
  const e = i.lastIndexOf("/");
  return e === -1 ? "" : e === 0 ? "/" : i.substr(0, e);
}
function j(i) {
  if (i === "/")
    return "/";
  i = c2(i);
  const e = i.lastIndexOf("/");
  return e === -1 ? i : i.substr(e + 1);
}
function c2(i) {
  const e = i[0] === "/";
  return i = E2(
    i.split("/").filter((t) => !!t),
    !e
  ).join("/"), (e ? "/" : "") + i.replace(/\/$/, "");
}
function E2(i, e) {
  let t = 0;
  for (let r = i.length - 1; r >= 0; r--) {
    const s = i[r];
    s === "." ? i.splice(r, 1) : s === ".." ? (i.splice(r, 1), t++) : t && (i.splice(r, 1), t--);
  }
  if (e)
    for (; t; t--)
      i.unshift("..");
  return i;
}
function P2(i, e) {
  return i === "/" ? true : (i = c2(i), e = c2(e), e.startsWith(i + "/") || e === i);
}
var g2 = class {
  constructor() {
    this.listeners = {};
  }
  emit(e, t) {
    this.listeners[e] && this.listeners[e].forEach(function(r) {
      r(t);
    });
  }
  on(e, t) {
    this.listeners[e] || (this.listeners[e] = []), this.listeners[e].push(t);
  }
  once(e, t) {
    const r = (...s) => {
      this.off(e, r), t(...s);
    };
    this.on(e, r);
  }
  off(e, t) {
    this.listeners[e] && (this.listeners[e] = this.listeners[e].filter(
      (r) => r !== t
    ));
  }
};
function x(i) {
  let r = 0, s = "";
  const o2 = [];
  let n2 = "";
  for (let l2 = 0; l2 < i.length; l2++) {
    const u2 = i[l2];
    u2 === "\\" ? ((i[l2 + 1] === '"' || i[l2 + 1] === "'") && l2++, n2 += i[l2]) : r === 0 ? u2 === '"' || u2 === "'" ? (r = 1, s = u2) : u2.match(/\s/) ? (n2.trim().length && o2.push(n2.trim()), n2 = u2) : o2.length && !n2 ? n2 = o2.pop() + u2 : n2 += u2 : r === 1 && (u2 === s ? (r = 0, s = "") : n2 += u2);
  }
  return n2 && o2.push(n2.trim()), o2;
}
var h = class extends g2 {
  constructor(e) {
    if (super(), this.buffer = [], this.writing = false, this.ended = false, this.length = 0, !e.write)
      throw new Error("WritablePolyfill requires write option");
    this._write = e.write, this.highWaterMark = e.highWaterMark ?? 16 * 1024, this.decodeStrings = e.decodeStrings ?? true, this.defaultEncoding = e.defaultEncoding ?? "utf8", this.defer = typeof queueMicrotask == "function" ? queueMicrotask : (t) => setTimeout(t, 0);
  }
  write(e, t = this.defaultEncoding, r = () => {
  }) {
    if (typeof t == "function" && (r = t, t = this.defaultEncoding), this.ended) {
      const o2 = new Error("write after end"), n2 = this.defer;
      return n2(() => r(o2)), this.emit("error", o2), false;
    }
    if (this.decodeStrings && typeof e == "string") {
      if (typeof import_buffer.Buffer < "u" && typeof import_buffer.Buffer.from == "function")
        e = import_buffer.Buffer.from(e, t);
      else if (typeof TextEncoder < "u")
        e = new TextEncoder().encode(e);
      else
        throw new Error(
          "String chunks are not supported in this environment: Buffer and TextEncoder are unavailable."
        );
      t = "buffer";
    }
    this.length += e.length ?? 1;
    const s = this.length >= this.highWaterMark;
    return this.buffer.push({ chunk: e, encoding: t, cb: r }), this.writing || this._clearBuffer(), !s;
  }
  end(e, t, r) {
    typeof e == "function" ? (r = e, e = void 0) : typeof t == "function" && (r = t, t = void 0), e !== void 0 && this.write(e, t, () => {
    }), this.ended = true, this.writing || this._clearBuffer(), r && this.defer(r);
  }
  // Stubs kept for API parity; add logic if you depend on corking.
  cork() {
  }
  uncork() {
  }
  setDefaultEncoding(e) {
    return this.defaultEncoding = e, this;
  }
  _clearBuffer() {
    const e = this.buffer.shift();
    if (!e) {
      this.ended && this.emit("finish");
      return;
    }
    this.writing = true, this._write(e.chunk, e.encoding, (t) => {
      this.writing = false, this.length -= e.chunk.length ?? 1, t && this.emit("error", t), e.cb(t), this.buffer.length ? this._clearBuffer() : (this.length < this.highWaterMark && this.emit("drain"), this.ended && this.emit("finish"));
    });
  }
};
function S(i) {
  return function(e, t = [], r = {}) {
    const s = new T2(), o2 = new _(s);
    return setTimeout(async () => {
      let n2 = [];
      if (t.length)
        n2 = [e, ...t];
      else if (typeof e == "string")
        n2 = x(e);
      else if (Array.isArray(e))
        n2 = e;
      else
        throw new Error("Invalid command ", e);
      try {
        const l2 = i(n2, o2, r);
        if (typeof l2 != "object" || l2 === null || !("then" in l2))
          throw new Error(
            `The program callback passed to createSpawnHandler() did not return a promise. It indicates there's a bug in your code. The callback must return a promise. PHP cannot interact with program that synchronously exists at the end of the proc_open() call. All the streams would be closed already. Make sure to put an "await new Promise(resolve => setTimeout(resolve, 1))before calling processApi.exit(0) in your callback to let PHP catch up with the stdout data.`
          );
        if (o2.exited)
          throw new Error(
            `The program callback passed to createSpawnHandler() exited synchronously. It indicates there's a bug in your code. The callback must return a promise. PHP cannot interact with program that synchronously exists at the end of the proc_open() call. All the streams would be closed already. Make sure to put an "await new Promise(resolve => setTimeout(resolve, 1))before calling processApi.exit(0) in your callback to let PHP catch up with the stdout data.`
          );
        s.emit("spawn", true), await l2;
      } catch (l2) {
        s.emit("error", l2), typeof l2 == "object" && l2 !== null && "message" in l2 && typeof l2.message == "string" && o2.stderr(l2.message), o2.exit(1);
      }
    }), s;
  };
}
var _ = class extends g2 {
  constructor(e) {
    super(), this.exited = false, this.stdinBuffer = [], this.childProcess = e, e.on("stdin", (t) => {
      this.stdinBuffer ? this.stdinBuffer.push(t.slice()) : this.emit("stdin", t);
    });
  }
  stdinEnd() {
    this.childProcess.stdin.ended || this.childProcess.stdin.end();
  }
  stdout(e) {
    this.childProcess.stdout.write(e);
  }
  stdoutEnd() {
    this.childProcess.stdout.ended || this.childProcess.stdout.end();
  }
  stderr(e) {
    this.childProcess.stderr.write(e);
  }
  stderrEnd() {
    this.childProcess.stderr.ended || this.childProcess.stderr.end();
  }
  notifySpawn() {
    this.childProcess.emit("spawn", true);
  }
  exit(e) {
    this.exited || (this.exited = true, this.stdinEnd(), this.stdoutEnd(), this.stderrEnd(), this.childProcess.emit("exit", e));
  }
  on(e, t) {
    if (super.on(e, t), e === "stdin" && this.stdinBuffer) {
      for (let r = 0; r < this.stdinBuffer.length; r++)
        this.emit("stdin", this.stdinBuffer[r]);
      this.stdinBuffer = null;
    }
  }
};
var M2 = 9743;
var T2 = class extends g2 {
  constructor(e = M2++) {
    super(), this.pid = e;
    const t = this;
    this.stdout = new h({
      write(r, s, o2) {
        t.stdout.emit("data", r), o2();
      }
    }), this.stderr = new h({
      write: (r, s, o2) => {
        t.stderr.emit("data", r), o2();
      }
    }), this.stdin = new h({
      write: (r, s, o2) => {
        t.emit("stdin", r), o2();
      }
    });
  }
};
var A = /* @__PURE__ */ Symbol.for(
  "@php-wasm/php-event-stdin-transfer"
);
var d2 = 20 * 1024 * 1024;

// Mobile/node_modules/@php-wasm/universal/index.js
var import_ini = __toESM(require_ini(), 1);

// Mobile/node_modules/@php-wasm/stream-compression/index.js
init_buffer_inject();
function U(...e) {
  const r = new Uint8Array(
    e.reduce((n2, a) => n2 + a.length, 0)
  );
  let t = 0;
  for (const n2 of e)
    r.set(n2, t), t += n2.length;
  return r;
}
function S2(e) {
  if (e === void 0) {
    let r = new Uint8Array();
    return new TransformStream({
      transform(t) {
        r = U(r, t);
      },
      flush(t) {
        t.enqueue(r);
      }
    });
  } else {
    const r = new ArrayBuffer(e || 0);
    let t = 0;
    return new TransformStream({
      transform(n2) {
        new Uint8Array(r).set(n2, t), t += n2.byteLength;
      },
      flush(n2) {
        n2.enqueue(new Uint8Array(r));
      }
    });
  }
}
function A2(e, r) {
  if (r === 0)
    return new ReadableStream({
      start(a) {
        a.close();
      }
    });
  const t = e.getReader({ mode: "byob" });
  let n2 = 0;
  return new ReadableStream({
    async pull(a) {
      const { value: i, done: s } = await t.read(
        new Uint8Array(r - n2)
      );
      if (s) {
        t.releaseLock(), a.close();
        return;
      }
      n2 += i.length, a.enqueue(i), n2 >= r && (t.releaseLock(), a.close());
    },
    cancel() {
      t.cancel();
    }
  });
}
async function c3(e, r) {
  return r !== void 0 && (e = A2(e, r)), await e.pipeThrough(S2(r)).getReader().read().then(({ value: t }) => t);
}
var E3 = class _E extends File {
  static fromArrayBuffer(r, t, n2) {
    return new _E(
      new ReadableStream({
        start(a) {
          a.enqueue(new Uint8Array(r)), a.close();
        }
      }),
      t,
      n2
    );
  }
  /**
   * Creates a new StreamedFile instance.
   *
   * @param readableStream The readable stream containing the file data.
   * @param name The name of the file.
   * @param options An object containing options such as the MIME type and file size.
   */
  constructor(r, t, n2) {
    super([], t, { type: n2 == null ? void 0 : n2.type }), this.readableStream = r, this.filesize = n2 == null ? void 0 : n2.filesize;
  }
  /**
   * Overrides the slice() method of the File class.
   *
   * @returns A Blob representing a portion of the file.
   */
  slice() {
    throw new Error("slice() is not possible on a StreamedFile");
  }
  /**
   * Returns the readable stream associated with the file.
   *
   * @returns The readable stream.
   */
  stream() {
    return this.readableStream;
  }
  /**
   * Loads the file data into memory and then returns it as a string.
   *
   * @returns File data as text.
   */
  async text() {
    return new TextDecoder().decode(await this.arrayBuffer());
  }
  /**
   * Loads the file data into memory and then returns it as an ArrayBuffer.
   *
   * @returns File data as an ArrayBuffer.
   */
  async arrayBuffer() {
    return await c3(this.stream());
  }
};
ReadableStream.prototype[Symbol.asyncIterator] || (ReadableStream.prototype[Symbol.asyncIterator] = async function* () {
  const e = this.getReader();
  try {
    for (; ; ) {
      const { done: r, value: t } = await e.read();
      if (r)
        return;
      yield t;
    }
  } finally {
    e.releaseLock();
  }
}, ReadableStream.prototype.iterate = // @ts-ignore
ReadableStream.prototype[Symbol.asyncIterator]);
var I2 = 110 * 1024;
var z = 10 * 1024;
var V = 1024 * 1024 * 1;
var H = new v2({ concurrency: 10 });

// Mobile/node_modules/@php-wasm/universal/index.js
var ve = (t) => {
  throw TypeError(t);
};
var me = (t, e, r) => e.has(t) || ve("Cannot " + r);
var u = (t, e, r) => (me(t, e, "read from private field"), r ? r.call(t) : e.get(t));
var _2 = (t, e, r) => e.has(t) ? ve("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, r);
var x2 = (t, e, r, n2) => (me(t, e, "write to private field"), n2 ? n2.call(t, r) : e.set(t, r), r);
var v3 = (t, e, r) => (me(t, e, "access private method"), r);
var ErrnoError = class extends Error {
  constructor(e, r, n2) {
    super(r, n2), this.name = "ErrnoError", this.errno = e;
  }
};
var FileErrorCodes = {
  0: "No error occurred. System call completed successfully.",
  1: "Argument list too long.",
  2: "Permission denied.",
  3: "Address in use.",
  4: "Address not available.",
  5: "Address family not supported.",
  6: "Resource unavailable, or operation would block.",
  7: "Connection already in progress.",
  8: "Bad file descriptor.",
  9: "Bad message.",
  10: "Device or resource busy.",
  11: "Operation canceled.",
  12: "No child processes.",
  13: "Connection aborted.",
  14: "Connection refused.",
  15: "Connection reset.",
  16: "Resource deadlock would occur.",
  17: "Destination address required.",
  18: "Mathematics argument out of domain of function.",
  19: "Reserved.",
  20: "File exists.",
  21: "Bad address.",
  22: "File too large.",
  23: "Host is unreachable.",
  24: "Identifier removed.",
  25: "Illegal byte sequence.",
  26: "Operation in progress.",
  27: "Interrupted function.",
  28: "Invalid argument.",
  29: "I/O error.",
  30: "Socket is connected.",
  31: "There is a directory under that path.",
  32: "Too many levels of symbolic links.",
  33: "File descriptor value too large.",
  34: "Too many links.",
  35: "Message too large.",
  36: "Reserved.",
  37: "Filename too long.",
  38: "Network is down.",
  39: "Connection aborted by network.",
  40: "Network unreachable.",
  41: "Too many files open in system.",
  42: "No buffer space available.",
  43: "No such device.",
  44: "There is no such file or directory OR the parent directory does not exist.",
  45: "Executable file format error.",
  46: "No locks available.",
  47: "Reserved.",
  48: "Not enough space.",
  49: "No message of the desired type.",
  50: "Protocol not available.",
  51: "No space left on device.",
  52: "Function not supported.",
  53: "The socket is not connected.",
  54: "Not a directory or a symbolic link to a directory.",
  55: "Directory not empty.",
  56: "State not recoverable.",
  57: "Not a socket.",
  58: "Not supported, or operation not supported on socket.",
  59: "Inappropriate I/O control operation.",
  60: "No such device or address.",
  61: "Value too large to be stored in data type.",
  62: "Previous owner died.",
  63: "Operation not permitted.",
  64: "Broken pipe.",
  65: "Protocol error.",
  66: "Protocol not supported.",
  67: "Protocol wrong type for socket.",
  68: "Result too large.",
  69: "Read-only file system.",
  70: "Invalid seek.",
  71: "No such process.",
  72: "Reserved.",
  73: "Connection timed out.",
  74: "Text file busy.",
  75: "Cross-device link.",
  76: "Extension: Capabilities insufficient."
};
function getEmscriptenFsError(t) {
  const e = typeof t == "object" ? t == null ? void 0 : t.errno : null;
  if (e in FileErrorCodes)
    return FileErrorCodes[e];
}
function rethrowFileSystemError(t = "") {
  return function(r) {
    return function(...n2) {
      try {
        return r.apply(this, n2);
      } catch (s) {
        const i = typeof s == "object" ? s == null ? void 0 : s.errno : null;
        if (i in FileErrorCodes) {
          const o2 = FileErrorCodes[i], a = typeof n2[1] == "string" ? n2[1] : null, c4 = a !== null ? t.replaceAll("{path}", a) : t;
          throw new ErrnoError(
            i,
            `${c4}: ${o2}`,
            {
              cause: s
            }
          );
        }
        throw s;
      }
    };
  };
}
var FSHelpers = class _FSHelpers {
  /**
   * Reads a file from the PHP filesystem and returns it as a string.
   *
   * @throws {@link @php-wasm/universal:ErrnoError} – If the file doesn't exist.
   * @param FS
   * @param  path - The file path to read.
   * @returns The file contents.
   */
  static readFileAsText(e, r) {
    return new TextDecoder().decode(_FSHelpers.readFileAsBuffer(e, r));
  }
  /**
   * Reads a file from the PHP filesystem and returns it as an array buffer.
   *
   * @throws {@link @php-wasm/universal:ErrnoError} – If the file doesn't exist.
   * @param FS
   * @param  path - The file path to read.
   * @returns The file contents.
   */
  static readFileAsBuffer(e, r) {
    return e.readFile(r);
  }
  /**
   * Overwrites data in a file in the PHP filesystem.
   * Creates a new file if one doesn't exist yet.
   *
   * @param FS
   * @param  path - The file path to write to.
   * @param  data - The data to write to the file.
   */
  static writeFile(e, r, n2) {
    e.writeFile(r, n2);
  }
  /**
   * Removes a file from the PHP filesystem.
   *
   * @throws {@link @php-wasm/universal:ErrnoError} – If the file doesn't exist.
   * @param FS
   * @param  path - The file path to remove.
   */
  static unlink(e, r) {
    e.unlink(r);
  }
  /**
   * Moves a file or directory in the PHP filesystem to a
   * new location.
   *
   * @param FS
   * @param fromPath The path to rename.
   * @param toPath The new path.
   */
  static mv(e, r, n2) {
    try {
      const s = e.lookupPath(r).node.mount, i = _FSHelpers.fileExists(e, n2) ? e.lookupPath(n2).node.mount : e.lookupPath(W(n2)).node.mount;
      s.mountpoint !== i.mountpoint ? (_FSHelpers.copyRecursive(e, r, n2), _FSHelpers.isDir(e, r) ? _FSHelpers.rmdir(e, r, { recursive: true }) : e.unlink(r)) : e.rename(r, n2);
    } catch (s) {
      const i = getEmscriptenFsError(s);
      throw i ? new Error(
        `Could not move ${r} to ${n2}: ${i}`,
        {
          cause: s
        }
      ) : s;
    }
  }
  /**
   * Removes a directory from the PHP filesystem.
   *
   * @param FS
   * @param path The directory path to remove.
   * @param options Options for the removal.
   */
  static rmdir(e, r, n2 = { recursive: true }) {
    const s = e.lookupPath(r, { follow: false });
    if ((s == null ? void 0 : s.node.mount.mountpoint) === r)
      throw new ErrnoError(10);
    n2 != null && n2.recursive && _FSHelpers.listFiles(e, r).forEach((i) => {
      const o2 = `${r}/${i}`;
      !_FSHelpers.isSymlink(e, o2) && _FSHelpers.isDir(e, o2) ? _FSHelpers.rmdir(e, o2, n2) : _FSHelpers.unlink(e, o2);
    }), e.getPath(e.lookupPath(r).node) === e.cwd() && e.chdir(m(e.cwd(), "..")), e.rmdir(r);
  }
  /**
   * Lists the files and directories in the given directory.
   *
   * @param FS
   * @param  path - The directory path to list.
   * @param  options - Options for the listing.
   * @returns The list of files and directories in the given directory.
   */
  static listFiles(e, r, n2 = { prependPath: false }) {
    if (!_FSHelpers.fileExists(e, r))
      return [];
    try {
      const s = e.readdir(r).filter(
        (i) => i !== "." && i !== ".."
      );
      if (n2.prependPath) {
        const i = r.replace(/\/$/, "");
        return s.map((o2) => `${i}/${o2}`);
      }
      return s;
    } catch (s) {
      return T.error(s, { path: r }), [];
    }
  }
  /**
   * Checks if a directory exists in the PHP filesystem.
   *
   * @param FS
   * @param  path – The path to check.
   * @returns True if the path is a directory, false otherwise.
   */
  static isDir(e, r) {
    return _FSHelpers.fileExists(e, r) ? e.isDir(e.lookupPath(r, { follow: true }).node.mode) : false;
  }
  /**
   * Checks if a file exists in the PHP filesystem.
   *
   * @param FS
   * @param  path – The path to check.
   * @returns True if the path is a file, false otherwise.
   */
  static isFile(e, r) {
    return _FSHelpers.fileExists(e, r) ? e.isFile(e.lookupPath(r, { follow: true }).node.mode) : false;
  }
  /**
   * Creates a symlink in the PHP filesystem.
   *
   * @param FS
   * @param target
   * @param link
   */
  static symlink(e, r, n2) {
    return e.symlink(r, n2);
  }
  /**
   * Checks if a path is a symlink in the PHP filesystem.
   *
   * @param FS
   * @param path
   * @returns True if the path is a symlink, false otherwise.
   */
  static isSymlink(e, r) {
    return _FSHelpers.fileExists(e, r) ? e.isLink(e.lookupPath(r).node.mode) : false;
  }
  /**
   * Reads the target of a symlink in the PHP filesystem.
   * @param FS
   * @param path
   * @returns The target of the symlink.
   * @throws {@link @php-wasm/universal:ErrnoError} – If the path is not a symlink.
   */
  static readlink(e, r) {
    return e.readlink(r);
  }
  /**
   * Gets the real path of a file in the PHP filesystem.
   * @param FS
   * @param path
   *
   * @returns The real path of the file.
   */
  static realpath(e, r) {
    return e.lookupPath(r, { follow: true }).path;
  }
  /**
   * Checks if a file (or a directory) exists in the PHP filesystem.
   *
   * @param FS
   * @param  path - The file path to check.
   * @returns True if the file exists, false otherwise.
   */
  static fileExists(e, r) {
    try {
      return e.lookupPath(r), true;
    } catch {
      return false;
    }
  }
  /**
   * Recursively creates a directory with the given path in the PHP filesystem.
   * For example, if the path is `/root/php/data`, and `/root` already exists,
   * it will create the directories `/root/php` and `/root/php/data`.
   *
   * @param FS
   * @param  path - The directory path to create.
   */
  static mkdir(e, r) {
    e.mkdirTree(r);
  }
  static copyRecursive(e, r, n2) {
    try {
      const s = e.lookupPath(r).node;
      if (e.isDir(s.mode)) {
        if (r === n2 || n2.startsWith(`${r}/`))
          throw new ErrnoError(28);
        e.mkdirTree(n2);
        const i = e.readdir(r).filter(
          (o2) => o2 !== "." && o2 !== ".."
        );
        for (const o2 of i)
          _FSHelpers.copyRecursive(
            e,
            m(r, o2),
            m(n2, o2)
          );
      } else e.isLink(s.mode) ? e.symlink(e.readlink(r), n2) : e.writeFile(n2, e.readFile(r));
    } catch (s) {
      const i = getEmscriptenFsError(s);
      throw i ? new Error(
        `Could not copy ${r} to ${n2}: ${i}`,
        {
          cause: s
        }
      ) : s;
    }
  }
};
FSHelpers.readFileAsText = rethrowFileSystemError('Could not read "{path}"')(
  FSHelpers.readFileAsText
);
FSHelpers.readFileAsBuffer = rethrowFileSystemError('Could not read "{path}"')(
  FSHelpers.readFileAsBuffer
);
FSHelpers.writeFile = rethrowFileSystemError('Could not write to "{path}"')(
  FSHelpers.writeFile
);
FSHelpers.unlink = rethrowFileSystemError('Could not unlink "{path}"')(
  FSHelpers.unlink
);
FSHelpers.rmdir = rethrowFileSystemError('Could not remove directory "{path}"')(
  FSHelpers.rmdir
);
FSHelpers.listFiles = rethrowFileSystemError(
  'Could not list files in "{path}"'
)(FSHelpers.listFiles);
FSHelpers.isDir = rethrowFileSystemError('Could not stat "{path}"')(
  FSHelpers.isDir
);
FSHelpers.isFile = rethrowFileSystemError('Could not stat "{path}"')(
  FSHelpers.isFile
);
FSHelpers.realpath = rethrowFileSystemError('Could not stat "{path}"')(
  FSHelpers.realpath
);
FSHelpers.fileExists = rethrowFileSystemError('Could not stat "{path}"')(
  FSHelpers.fileExists
);
FSHelpers.mkdir = rethrowFileSystemError('Could not create directory "{path}"')(
  FSHelpers.mkdir
);
var _private = /* @__PURE__ */ new WeakMap();
var D;
var Y;
var PHPWorker = class {
  /** @inheritDoc */
  constructor(e, r) {
    _2(this, D);
    _2(this, Y);
    this.absoluteUrl = "", this.documentRoot = "", this.chroot = null, x2(this, D, /* @__PURE__ */ new Map()), x2(this, Y, /* @__PURE__ */ new WeakSet()), this.onMessageListeners = [], _private.set(this, {
      monitor: r
    }), e && this.__internal_setRequestHandler(e);
  }
  __internal_setRequestHandler(e) {
    this.absoluteUrl = e.absoluteUrl, this.documentRoot = e.documentRoot, this.chroot = this.documentRoot, _private.set(this, {
      ..._private.get(this),
      requestHandler: e
    });
  }
  /**
   * @internal
   * @deprecated
   * Do not use this method directly in the code consuming
   * the web API. It will change or even be removed without
   * a warning.
   */
  __internal_getPHP() {
    return _private.get(this).php;
  }
  /**
   * @internal
   * @deprecated
   * Do not use this method directly in the code consuming
   * the web API. It will change or even be removed without
   * a warning.
   */
  __internal_getRequestHandler() {
    return this.getRequestHandler();
  }
  async setPrimaryPHP(e) {
    _private.set(this, {
      ..._private.get(this),
      php: e
    });
  }
  /** @inheritDoc @php-wasm/universal!PHPRequestHandler.pathToInternalUrl  */
  pathToInternalUrl(e) {
    return this.getRequestHandler().pathToInternalUrl(e);
  }
  /** @inheritDoc @php-wasm/universal!PHPRequestHandler.internalUrlToPath  */
  internalUrlToPath(e) {
    return this.getRequestHandler().internalUrlToPath(e);
  }
  /**
   * The onDownloadProgress event listener.
   */
  async onDownloadProgress(e) {
    var r;
    return (r = _private.get(this).monitor) == null ? void 0 : r.addEventListener("progress", e);
  }
  /** @inheritDoc @php-wasm/universal!PHP.mv  */
  async mv(e, r) {
    return _private.get(this).php.mv(e, r);
  }
  /** @inheritDoc @php-wasm/universal!PHP.cp  */
  async cp(e, r) {
    return _private.get(this).php.cp(e, r);
  }
  /** @inheritDoc @php-wasm/universal!PHP.rmdir  */
  async rmdir(e, r) {
    return _private.get(this).php.rmdir(e, r);
  }
  /** @inheritDoc @php-wasm/universal!PHPRequestHandler.request */
  async request(e) {
    return await this.getRequestHandler().request(e);
  }
  /**
   * Handles a request with streaming support for large responses.
   * Returns a StreamedPHPResponse that allows processing the response
   * body incrementally without buffering the entire response in memory.
   *
   * This is useful for large file downloads (>2GB) that would otherwise
   * exceed JavaScript's Uint8Array size limits.
   *
   * @param request - PHP Request data.
   */
  async requestStreamed(e) {
    return await this.getRequestHandler().requestStreamed(e);
  }
  /** @inheritDoc @php-wasm/universal!/PHP.run */
  async run(e) {
    const r = _private.get(this), n2 = r.php;
    if (n2 && (e.usePrimaryPhp || !r.requestHandler && !n2.requestHandler))
      return this.registerWorkerListeners(n2), await n2.run(e);
    const { php: s, reap: i } = await this.acquirePHPInstance();
    try {
      return await s.run(e);
    } finally {
      i();
    }
  }
  /**
   * Starts a PHP request and returns its output streams before PHP exits.
   *
   * A pooled PHP instance remains checked out until `response.finished`
   * settles. If the request fails before returning a response, the instance
   * is released immediately. A non-zero PHP exit is exposed through
   * `response.exitCode` instead of making this method reject.
   *
   * @param request - PHP code or script path, request metadata, and environment.
   * @returns A streamed response whose output can be consumed incrementally.
   * @throws When a PHP instance cannot be acquired or the request cannot start.
   */
  async runStream(e) {
    const r = _private.get(this), n2 = r.php;
    if (n2 && (e.usePrimaryPhp || !r.requestHandler && !n2.requestHandler))
      return this.registerWorkerListeners(n2), await n2.runStream(e);
    const { php: s, reap: i } = await this.acquirePHPInstance();
    let o2;
    try {
      o2 = await s.runStream(e);
    } catch (a) {
      throw i(), a;
    }
    return o2.finished.finally(i), o2;
  }
  /** @inheritDoc @php-wasm/universal!/PHP.cli */
  async cli(e, r) {
    const n2 = _private.get(this), s = n2.php;
    if (!n2.requestHandler && !(s != null && s.requestHandler) && s)
      return await s.cli(e, r);
    const { php: i, reap: o2 } = await this.acquirePHPInstance();
    let a;
    try {
      a = await i.cli(e, r);
    } catch (c4) {
      throw o2(), c4;
    }
    return a.finished.finally(o2), a;
  }
  /** @inheritDoc @php-wasm/universal!/PHP.chdir */
  chdir(e) {
    return this.chroot = e, _private.get(this).php.chdir(e);
  }
  /** @inheritDoc @php-wasm/universal!/PHP.chdir */
  cwd() {
    return _private.get(this).php.cwd();
  }
  /**
   * @returns A PHP instance with a consistent chroot.
   */
  async acquirePHPInstance() {
    const { php: e, reap: r } = await this.getRequestHandler().instanceManager.acquirePHPInstance();
    return this.chroot !== null && e.chdir(this.chroot), this.registerWorkerListeners(e), { php: e, reap: r };
  }
  /** @inheritDoc @php-wasm/universal!/PHP.setSapiName */
  setSapiName(e) {
    _private.get(this).php.setSapiName(e);
  }
  /** @inheritDoc @php-wasm/universal!/PHP.mkdir */
  mkdir(e) {
    return _private.get(this).php.mkdir(e);
  }
  /** @inheritDoc @php-wasm/universal!/PHP.mkdirTree */
  mkdirTree(e) {
    return _private.get(this).php.mkdirTree(e);
  }
  /** @inheritDoc @php-wasm/universal!/PHP.readFileAsText */
  readFileAsText(e) {
    return _private.get(this).php.readFileAsText(e);
  }
  /** @inheritDoc @php-wasm/universal!/PHP.readFileAsBuffer */
  readFileAsBuffer(e) {
    return _private.get(this).php.readFileAsBuffer(e);
  }
  /** @inheritDoc @php-wasm/universal!/PHP.writeFile */
  writeFile(e, r) {
    return _private.get(this).php.writeFile(e, r);
  }
  /** @inheritDoc @php-wasm/universal!/PHP.unlink */
  unlink(e) {
    return _private.get(this).php.unlink(e);
  }
  /** @inheritDoc @php-wasm/universal!/PHP.listFiles */
  listFiles(e, r) {
    return _private.get(this).php.listFiles(e, r);
  }
  /** @inheritDoc @php-wasm/universal!/PHP.isDir */
  isDir(e) {
    return _private.get(this).php.isDir(e);
  }
  /** @inheritDoc @php-wasm/universal!/PHP.isFile */
  isFile(e) {
    return _private.get(this).php.isFile(e);
  }
  /** @inheritDoc @php-wasm/universal!/PHP.fileExists */
  fileExists(e) {
    return _private.get(this).php.fileExists(e);
  }
  /** @inheritDoc @php-wasm/universal!/PHP.onMessage */
  onMessage(e) {
    return this.onMessageListeners.push(e), async () => {
      this.onMessageListeners = this.onMessageListeners.filter(
        (r) => r !== e
      );
    };
  }
  /** @inheritDoc @php-wasm/universal!/PHP.defineConstant */
  defineConstant(e, r) {
    _private.get(this).php.defineConstant(e, r);
  }
  /** @inheritDoc @php-wasm/universal!/PHP.addEventListener */
  addEventListener(e, r) {
    u(this, D).has(e) || u(this, D).set(e, /* @__PURE__ */ new Set()), u(this, D).get(e).add(r);
  }
  /**
   * Removes an event listener for a PHP event.
   * @param eventType - The type of event to remove the listener from.
   * @param listener - The listener function to be removed.
   */
  removeEventListener(e, r) {
    var n2;
    (n2 = u(this, D).get(e)) == null || n2.delete(r);
  }
  dispatchEvent(e) {
    const r = u(this, D).get(e.type);
    if (!r)
      return;
    const n2 = [...r], s = A in e && e[A] === true && "stdin" in e && typeof ReadableStream < "u" && e.stdin instanceof ReadableStream;
    if (n2.length > 1 && s) {
      let i = e.stdin;
      for (let o2 = 0; o2 < n2.length - 1; o2++) {
        const [a, c4] = i.tee();
        i = c4, n2[o2]({ ...e, stdin: a });
      }
      n2[n2.length - 1]({
        ...e,
        stdin: i
      });
      return;
    }
    for (const i of n2)
      i(e);
  }
  registerWorkerListeners(e) {
    u(this, Y).has(e) || (u(this, Y).add(e), e.addEventListener("*", async (r) => {
      this.dispatchEvent(r);
    }), e.onMessage(async (r) => {
      for (const n2 of this.onMessageListeners) {
        const s = await n2(r);
        if (s)
          return s;
      }
      return "";
    }));
  }
  async [Symbol.asyncDispose]() {
    var e;
    await ((e = this.getRequestHandler(false)) == null ? void 0 : e[Symbol.asyncDispose]());
  }
  getRequestHandler(e = true) {
    var n2;
    const r = _private.get(this);
    if (r.requestHandler)
      return r.requestHandler;
    if ((n2 = r.php) != null && n2.requestHandler)
      return this.__internal_setRequestHandler(r.php.requestHandler), r.php.requestHandler;
    if (e)
      throw new Error("PHPWorker is not connected to a request handler.");
  }
};
D = /* @__PURE__ */ new WeakMap(), Y = /* @__PURE__ */ new WeakMap();
function isExitCode(t) {
  return t instanceof Error ? (t == null ? void 0 : t.name) === "ExitStatus" && "status" in t : false;
}
var RuntimeId = /* @__PURE__ */ Symbol("RuntimeId");
var loadedRuntimes = /* @__PURE__ */ new Map();
var lastRuntimeId = 0;
async function loadPHPRuntime(t, ...e) {
  const r = Object.assign({}, ...e), [n2, s, i] = makePromise(), o2 = t.init(currentJsRuntime, {
    onAbort(l2) {
      i(l2), T.error(l2);
    },
    ENV: {},
    // Emscripten sometimes prepends a '/' to the path, which
    // breaks vite dev mode. An identity `locateFile` function
    // fixes it.
    locateFile: (l2) => l2,
    ...r,
    noInitialRun: true,
    onRuntimeInitialized() {
      r.onRuntimeInitialized && r.onRuntimeInitialized(o2), s();
    }
  });
  await n2;
  const a = r.phpWasmAsyncMode ?? t.phpWasmAsyncMode;
  a && (o2.phpWasmAsyncMode = a);
  const c4 = ++lastRuntimeId;
  return o2.FS, o2.id = c4, o2.originalExit = o2._exit, o2._exit = function(l2) {
    return o2.outboundNetworkProxyServer && (o2.outboundNetworkProxyServer.close(), o2.outboundNetworkProxyServer.closeAllConnections()), loadedRuntimes.delete(c4), o2.originalExit(l2);
  }, o2[RuntimeId] = c4, loadedRuntimes.set(c4, o2), c4;
}
function popLoadedRuntime(t, {
  dangerouslyKeepTheRuntimeInTheMap: e = false
} = {}) {
  var n2;
  const r = loadedRuntimes.get(t);
  if (!r)
    throw new Error(`Runtime with id ${t} not found`);
  if (e) {
    if (!((n2 = process == null ? void 0 : process.env) != null && n2.TEST))
      throw new Error("Cannot pop runtime in non-test environment");
    return r;
  }
  return loadedRuntimes.delete(t), r;
}
var currentJsRuntime = (function() {
  var t;
  return typeof process < "u" && ((t = process.release) == null ? void 0 : t.name) === "node" ? "NODE" : typeof window < "u" ? "WEB" : typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope ? "WORKER" : "NODE";
})();
var makePromise = () => {
  const t = [], e = new Promise((r, n2) => {
    t.push(r, n2);
  });
  return t.unshift(e), t;
};
var responseTexts = {
  500: "Internal Server Error",
  502: "Bad Gateway",
  404: "Not Found",
  403: "Forbidden",
  401: "Unauthorized",
  400: "Bad Request",
  301: "Moved Permanently",
  302: "Found",
  307: "Temporary Redirect",
  308: "Permanent Redirect",
  204: "No Content",
  201: "Created",
  200: "OK"
};
var re;
var se;
var de = class de2 {
  constructor(e, r, n2, s) {
    _2(this, re);
    _2(this, se);
    this.cachedParsedHeaders = null, this.cachedStdoutBytes = null, this.cachedStderrText = null;
    const [i, o2] = e.tee();
    x2(this, re, i), x2(this, se, o2), this.stdout = r, this.stderr = n2, this.exitCode = s;
  }
  /**
   * Creates a StreamedPHPResponse from a buffered PHPResponse.
   * Useful for unifying response handling when both types may be returned.
   */
  static fromPHPResponse(e) {
    const r = new ReadableStream({
      start(a) {
        a.enqueue(e.bytes), a.close();
      }
    }), n2 = [];
    for (const [a, c4] of Object.entries(e.headers))
      for (const l2 of c4)
        n2.push(`${a}: ${l2}`);
    const s = JSON.stringify({
      status: e.httpStatusCode,
      headers: n2
    }), i = new ReadableStream({
      start(a) {
        a.enqueue(new TextEncoder().encode(s)), a.close();
      }
    }), o2 = new ReadableStream({
      start(a) {
        e.errors.length > 0 && a.enqueue(
          new TextEncoder().encode(e.errors)
        ), a.close();
      }
    });
    return new de2(
      i,
      r,
      o2,
      Promise.resolve(e.exitCode)
    );
  }
  /**
   * Creates a StreamedPHPResponse for a given HTTP status code.
   * Shorthand for `StreamedPHPResponse.fromPHPResponse(PHPResponse.forHttpCode(...))`.
   */
  static forHttpCode(e, r = "") {
    return de2.fromPHPResponse(
      PHPResponse.forHttpCode(e, r)
    );
  }
  /**
   * Returns the raw headers stream for serialization purposes.
   * For parsed headers, use the `headers` property instead.
   */
  getHeadersStream() {
    return u(this, re);
  }
  /**
   * True if the response is successful (HTTP status code 200-399),
   * false otherwise.
   */
  async ok() {
    try {
      const e = await this.httpStatusCode;
      return e >= 200 && e < 400;
    } catch {
      return false;
    }
  }
  /**
   * Resolves when the response has finished processing – either successfully or not.
   */
  get finished() {
    return Promise.allSettled([this.exitCode.finally(() => {
    })]).then(
      () => {
      }
    );
  }
  /**
   * Resolves once HTTP headers are available.
   */
  get headers() {
    return this.getParsedHeaders().then((e) => e.headers);
  }
  /**
   * Resolves once HTTP status code is available.
   */
  get httpStatusCode() {
    return this.getParsedHeaders().then((e) => e.httpStatusCode).then((e) => e !== void 0 ? e : this.getParsedHeaders().then(
      (r) => r.httpStatusCode,
      () => 200
    )).catch(() => 500);
  }
  /**
   * Exposes the stdout bytes as they're produced by the PHP instance
   */
  get stdoutText() {
    return this.stdoutBytes.then(
      (e) => new TextDecoder().decode(e)
    );
  }
  /**
   * Exposes the stdout bytes as they're produced by the PHP instance
   */
  get stdoutBytes() {
    return this.cachedStdoutBytes || (this.cachedStdoutBytes = streamToBytes(this.stdout)), this.cachedStdoutBytes;
  }
  /**
   * Exposes the stderr bytes as they're produced by the PHP instance
   */
  get stderrText() {
    return this.cachedStderrText || (this.cachedStderrText = streamToText(this.stderr)), this.cachedStderrText;
  }
  async getParsedHeaders() {
    return this.cachedParsedHeaders || (this.cachedParsedHeaders = parseHeadersStream(
      u(this, se)
    )), await this.cachedParsedHeaders;
  }
};
re = /* @__PURE__ */ new WeakMap(), se = /* @__PURE__ */ new WeakMap();
var StreamedPHPResponse = de;
async function parseHeadersStream(t) {
  const e = await streamToText(t);
  let r;
  try {
    r = JSON.parse(e);
  } catch {
    return { headers: {}, httpStatusCode: 200 };
  }
  const n2 = {};
  for (const s of r.headers) {
    if (!s.includes(": "))
      continue;
    const i = s.indexOf(": "), o2 = s.substring(0, i).toLowerCase(), a = s.substring(i + 2);
    o2 in n2 || (n2[o2] = []), n2[o2].push(a);
  }
  return {
    headers: n2,
    httpStatusCode: r.status
  };
}
async function streamToText(t) {
  const e = t.pipeThrough(new TextDecoderStream()).getReader(), r = [];
  for (; ; ) {
    const { done: n2, value: s } = await e.read();
    if (n2)
      return r.join("");
    s && r.push(s);
  }
}
async function streamToBytes(t) {
  const e = t.getReader(), r = [];
  for (; ; ) {
    const { done: n2, value: s } = await e.read();
    if (n2) {
      const i = r.reduce(
        (c4, l2) => c4 + l2.byteLength,
        0
      ), o2 = new Uint8Array(i);
      let a = 0;
      for (const c4 of r)
        o2.set(c4, a), a += c4.byteLength;
      return o2;
    }
    s && r.push(s);
  }
}
var PHPResponse = class _PHPResponse {
  constructor(e, r, n2, s = "", i = 0) {
    this.httpStatusCode = e, this.headers = r, this.bytes = n2, this.exitCode = i, this.errors = s;
  }
  static forHttpCode(e, r = "") {
    return new _PHPResponse(
      e,
      {},
      new TextEncoder().encode(
        r || responseTexts[e] || ""
      )
    );
  }
  static fromRawData(e) {
    return new _PHPResponse(
      e.httpStatusCode,
      e.headers,
      e.bytes,
      e.errors,
      e.exitCode
    );
  }
  static async fromStreamedResponse(e) {
    return await e.finished, new _PHPResponse(
      await e.httpStatusCode,
      await e.headers,
      await e.stdoutBytes,
      await e.stderrText,
      await e.exitCode
    );
  }
  /**
   * True if the response is successful (HTTP status code 200-399),
   * false otherwise.
   */
  ok() {
    return this.httpStatusCode >= 200 && this.httpStatusCode < 400;
  }
  toRawData() {
    return {
      headers: this.headers,
      bytes: this.bytes,
      errors: this.errors,
      exitCode: this.exitCode,
      httpStatusCode: this.httpStatusCode
    };
  }
  /**
   * Response body as JSON.
   */
  get json() {
    return JSON.parse(this.text);
  }
  /**
   * Response body as text.
   */
  get text() {
    return new TextDecoder().decode(this.bytes);
  }
};
var _a;
var kError = /* @__PURE__ */ Symbol("error");
var kMessage = /* @__PURE__ */ Symbol("message");
var ErrorEvent2 = class extends (_a = Event, _a) {
  /**
   * Create a new `ErrorEvent`.
   *
   * @param type The name of the event
   * @param options A dictionary object that allows for setting
   *                  attributes via object members of the same name.
   */
  constructor(e, r = {}) {
    super(e), this[kError] = r.error === void 0 ? null : r.error, this[kMessage] = r.message === void 0 ? "" : r.message;
  }
  get error() {
    return this[kError];
  }
  get message() {
    return this[kMessage];
  }
};
Object.defineProperty(ErrorEvent2.prototype, "error", { enumerable: true });
Object.defineProperty(ErrorEvent2.prototype, "message", { enumerable: true });
var ErrorEvent = typeof globalThis.ErrorEvent == "function" ? globalThis.ErrorEvent : ErrorEvent2;
var UnhandledRejectionsTarget = class extends EventTarget {
  constructor() {
    super(...arguments), this.listenersCount = 0;
  }
  addEventListener(e, r, n2) {
    ++this.listenersCount, super.addEventListener(
      e,
      r,
      n2
    );
  }
  removeEventListener(e, r, n2) {
    --this.listenersCount, super.removeEventListener(
      e,
      r,
      n2
    );
  }
  hasListeners() {
    return this.listenersCount > 0;
  }
};
function improveWASMErrorReporting(t) {
  const e = new UnhandledRejectionsTarget();
  for (const r in t.wasmExports)
    if (typeof t.wasmExports[r] == "function") {
      const n2 = t.wasmExports[r];
      t.wasmExports[r] = function(...s) {
        var i;
        try {
          return n2(...s);
        } catch (o2) {
          if (!(o2 instanceof Error))
            throw o2;
          t.lastAsyncifyStackSource && (o2.cause = t.lastAsyncifyStackSource);
          const a = clarifyErrorMessage(
            o2,
            (i = t.lastAsyncifyStackSource) == null ? void 0 : i.stack
          );
          if (e.hasListeners()) {
            o2.message = a;
            const c4 = new ErrorEvent("error", { error: o2 });
            throw e.dispatchEvent(c4), o2;
          }
          throw (!isExitCode(o2) || o2.status !== 0) && showCriticalErrorBox(a), o2;
        }
      };
    }
  return e;
}
var functionsMaybeMissingFromAsyncify = [];
function getFunctionsMaybeMissingFromAsyncify() {
  return functionsMaybeMissingFromAsyncify;
}
function clarifyErrorMessage(t, e) {
  if (t.message === "unreachable") {
    let r = UNREACHABLE_ERROR;
    e || (r += `

This stack trace is lacking. For a better one initialize 
the PHP runtime with debug: true, e.g. loadNodeRuntime('8.1', { emscriptenOptions: { debug: true } }).

`);
    const n2 = new Set(
      extractPHPFunctionsFromStack(e || "")
    );
    let s = t;
    do {
      for (const i of extractPHPFunctionsFromStack(
        s.stack || ""
      ))
        n2.add(i);
      s = s.cause;
    } while (s);
    functionsMaybeMissingFromAsyncify = Array.from(n2);
    for (const i of n2)
      r += `    * ${i}
`;
    return r += `Original error message: ${t.message}
`, r;
  }
  return t.message;
}
var UNREACHABLE_ERROR = `
"unreachable" WASM instruction executed.

The typical reason is a PHP function missing from the ASYNCIFY_ONLY
list when building PHP.wasm.

You will need to file a new issue in the WordPress Playground repository
and paste this error message there:

https://github.com/WordPress/wordpress-playground/issues/new

If you're a core developer, the typical fix is to:

* Isolate a minimal reproduction of the error
* Add a reproduction of the error to php-asyncify.spec.ts in the WordPress Playground repository
* Run 'npm run fix-asyncify'
* Commit the changes, push to the repo, release updated NPM packages

Below is a list of all the PHP functions found in the stack trace to
help with the minimal reproduction. If they're all already listed in
the Dockerfile, you'll need to trigger this error again with long stack
traces enabled. In node.js, you can do it using the --stack-trace-limit=100
CLI option: 

`;
var redBg = "\x1B[41m";
var bold = "\x1B[1m";
var reset = "\x1B[0m";
var eol = "\x1B[K";
var logged = false;
function showCriticalErrorBox(t) {
  if (!logged && (logged = true, !(t != null && t.trim().startsWith("Program terminated with exit")))) {
    T.log(`${redBg}
${eol}
${bold}  WASM ERROR${reset}${redBg}`);
    for (const e of t.split(`
`))
      T.log(`${eol}  ${e} `);
    T.log(`${reset}`);
  }
}
function extractPHPFunctionsFromStack(t) {
  try {
    const e = t.split(`
`).slice(1).map((r) => {
      const n2 = r.trim().substring(3).split(" ");
      return {
        fn: n2.length >= 2 ? n2[0] : "<unknown>",
        isWasm: r.includes("wasm:/")
      };
    }).filter(
      ({ fn: r, isWasm: n2 }) => n2 && !r.startsWith("dynCall_") && !r.startsWith("invoke_")
    ).map(({ fn: r }) => r);
    return Array.from(new Set(e));
  } catch {
    return [];
  }
}
var STRING = "string";
var NUMBER = "number";
var __private__dont__use = /* @__PURE__ */ Symbol("__private__dont__use");
var PHPExecutionFailureError = class extends Error {
  constructor(e, r, n2) {
    super(e), this.response = r, this.source = n2;
  }
};
var MountStillActiveError = class extends Error {
  constructor(e) {
    super("The filesystem could not be flushed and remains mounted.", {
      cause: e
    }), this.name = "MountStillActiveError";
  }
};
var PHP_INI_PATH = "/internal/shared/php.ini";
var AUTO_PREPEND_SCRIPT = "/internal/shared/auto_prepend_file.php";
var OPCACHE_FILE_FOLDER = "/internal/shared/opcache";
var Q;
var z2;
var G;
var j2;
var J;
var W2;
var K;
var ne;
var k;
var y;
var ye;
var Ee;
var xe;
var Se;
var ke;
var Fe;
var be;
var Re;
var He;
var ge;
var Te;
var Pe;
var we;
var PHP = class {
  /**
   * Initializes a PHP runtime.
   *
   * @internal
   * @param  PHPRuntime - Optional. PHP Runtime ID as initialized by loadPHPRuntime.
   * @param  requestHandlerOptions - Optional. Options for the PHPRequestHandler. If undefined, no request handler will be initialized.
   */
  constructor(t) {
    _2(this, y);
    _2(this, Q);
    _2(this, z2, false);
    _2(this, G, null);
    _2(this, j2, /* @__PURE__ */ new Map([
      // Listen to all events
      ["*", /* @__PURE__ */ new Set()]
    ]));
    _2(this, J, []);
    _2(this, W2, {});
    _2(this, K);
    _2(this, ne, /* @__PURE__ */ new Map());
    _2(this, k, {
      enabled: false,
      recreateRuntime: () => 0,
      needsRotating: false,
      maxRequests: 400,
      requestsMade: 0
    });
    this.semaphore = new v2({ concurrency: 1 }), t !== void 0 && this.initializeRuntime(t), this.addEventListener("request.error", (e) => {
      e.source === "php-wasm" && (u(this, k).needsRotating = true);
    });
  }
  /**
   * Adds an event listener for a PHP event.
   * @param eventType - The type of event to listen for.
   * @param listener - The listener function to be called when the event is triggered.
   */
  addEventListener(t, e) {
    u(this, j2).has(t) || u(this, j2).set(t, /* @__PURE__ */ new Set()), u(this, j2).get(t).add(e);
  }
  /**
   * Removes an event listener for a PHP event.
   * @param eventType - The type of event to remove the listener from.
   * @param listener - The listener function to be removed.
   */
  removeEventListener(t, e) {
    var r;
    (r = u(this, j2).get(t)) == null || r.delete(e);
  }
  dispatchEvent(t) {
    const e = [
      ...u(this, j2).get(t.type) || [],
      ...u(this, j2).get("*") || []
    ];
    if (e.length === 0)
      return;
    const r = A in t && t[A] === true && "stdin" in t && typeof ReadableStream < "u" && t.stdin instanceof ReadableStream;
    if (e.length > 1 && r) {
      let n2 = t.stdin;
      for (let s = 0; s < e.length - 1; s++) {
        const [i, o2] = n2.tee();
        n2 = o2, e[s]({ ...t, stdin: i });
      }
      e[e.length - 1]({
        ...t,
        stdin: n2
      });
      return;
    }
    for (const n2 of e)
      n2(t);
  }
  /**
   * Listens to message sent by the PHP code.
   *
   * To dispatch messages, call:
   *
   *     post_message_to_js(string $data)
   *
   *     Arguments:
   *         $data (string) – Data to pass to JavaScript.
   *
   * @example
   *
   * ```ts
   * const php = await PHP.load('8.0');
   *
   * php.onMessage(
   *     // The data is always passed as a string
   *     function (data: string) {
   *         // Let's decode and log the data:
   *         console.log(JSON.parse(data));
   *     }
   * );
   *
   * // Now that we have a listener in place, let's
   * // dispatch a message:
   * await php.run({
   *     code: `<?php
   *         post_message_to_js(
   *             json_encode([
   *                 'post_id' => '15',
   *                 'post_title' => 'This is a blog post!'
   *             ])
   *         ));
   *     `,
   * });
   * ```
   *
   * @param listener Callback function to handle the message.
   */
  onMessage(t) {
    return u(this, J).push(t), async () => {
      x2(this, J, u(this, J).filter(
        (e) => e !== t
      ));
    };
  }
  async setSpawnHandler(handler) {
    typeof handler == "string" && (handler = S(eval(handler))), x2(this, K, handler);
  }
  /**
   * Overrides spawning of a specific binary, e.g. `sendmail`. The override
   * applies to any argv[0] whose basename matches `command` and takes
   * precedence over the handler installed via setSpawnHandler().
   */
  setCommandSpawnHandler(t, e) {
    u(this, ne).set(t, e);
  }
  /** @deprecated Use PHPRequestHandler instead. */
  get absoluteUrl() {
    return this.requestHandler.absoluteUrl;
  }
  /** @deprecated Use PHPRequestHandler instead. */
  get documentRoot() {
    return this.requestHandler.documentRoot;
  }
  /** @deprecated Use PHPRequestHandler instead. */
  pathToInternalUrl(t) {
    return this.requestHandler.pathToInternalUrl(t);
  }
  /** @deprecated Use PHPRequestHandler instead. */
  internalUrlToPath(t) {
    return this.requestHandler.internalUrlToPath(t);
  }
  initializeRuntime(t) {
    if (this[__private__dont__use])
      throw new Error("PHP runtime already initialized.");
    const e = popLoadedRuntime(t);
    if (!e)
      throw new Error("Invalid PHP runtime id.");
    if (this[__private__dont__use] = e, e.spawnProcess = (r, n2, s) => v3(this, y, ye).call(this, r, n2, s), this[__private__dont__use].ccall(
      "wasm_set_phpini_path",
      null,
      ["string"],
      [PHP_INI_PATH]
    ), !this.fileExists(PHP_INI_PATH)) {
      const r = [
        // OPCache
        "opcache.enable = 1",
        "opcache.enable_cli = 1",
        "opcache.jit = 0",
        "opcache.interned_strings_buffer = 8",
        "opcache.max_accelerated_files = 1000",
        "opcache.memory_consumption = 64",
        "opcache.max_wasted_percentage = 5",
        "opcache.file_cache = " + OPCACHE_FILE_FOLDER,
        // Always enable the file cache.
        "opcache.file_cache_only = 1",
        "opcache.file_cache_consistency_checks = 1"
      ];
      this.fileExists(OPCACHE_FILE_FOLDER) || this.mkdir(OPCACHE_FILE_FOLDER), this.writeFile(
        PHP_INI_PATH,
        [
          "auto_prepend_file=" + AUTO_PREPEND_SCRIPT,
          "memory_limit=256M",
          "ignore_repeated_errors = 1",
          "error_reporting = E_ALL",
          "display_errors = 1",
          "html_errors = 1",
          "display_startup_errors = On",
          "log_errors = 1",
          "always_populate_raw_post_data = -1",
          "upload_max_filesize = 2000M",
          "post_max_size = 2000M",
          "allow_url_fopen = On",
          "allow_url_include = Off",
          "session.save_path = /home/web_user",
          "implicit_flush = 1",
          "output_buffering = 0",
          "max_execution_time = 0",
          "max_input_time = -1",
          ...r
        ].join(`
`)
      );
    }
    this.fileExists(AUTO_PREPEND_SCRIPT) || this.writeFile(
      AUTO_PREPEND_SCRIPT,
      `<?php
				// Define constants set via defineConstant() calls
				if(file_exists('/internal/shared/consts.json')) {
					$consts = json_decode(file_get_contents('/internal/shared/consts.json'), true);
					foreach ($consts as $const => $value) {
						if (!defined($const) && is_scalar($value)) {
							define($const, $value);
						}
					}
				}
				// Preload all the files from /internal/shared/preload
				foreach (glob('/internal/shared/preload/*.php') as $file) {
					require_once $file;
				}
				`
    ), e.onMessage = async (r) => {
      for (const n2 of u(this, J)) {
        const s = await n2(r);
        if (s)
          return s;
      }
      return "";
    }, x2(this, G, improveWASMErrorReporting(e)), this.dispatchEvent({
      type: "runtime.initialized"
    });
  }
  /** @inheritDoc */
  async setSapiName(t) {
    if (this[__private__dont__use].ccall(
      "wasm_set_sapi_name",
      NUMBER,
      [STRING],
      [t]
    ) !== 0)
      throw new Error(
        "Could not set SAPI name. This can only be done before the PHP WASM module is initialized.Did you already dispatch any requests?"
      );
    x2(this, Q, t);
  }
  /**
   * Changes the current working directory in the PHP filesystem.
   * This is the directory that will be used as the base for relative paths.
   * For example, if the current working directory is `/root/php`, and the
   * path is `data`, the absolute path will be `/root/php/data`.
   *
   * @param  path - The new working directory.
   */
  chdir(t) {
    this[__private__dont__use].FS.chdir(t);
  }
  /**
   * Gets the current working directory in the PHP filesystem.
   *
   * @returns The current working directory.
   */
  cwd() {
    return this[__private__dont__use].FS.cwd();
  }
  /**
   * Changes the permissions of a file or directory.
   * @param path - The path to the file or directory.
   * @param mode - The new permissions.
   */
  chmod(t, e) {
    this[__private__dont__use].FS.chmod(t, e);
  }
  /**
   * Do not use. Use new PHPRequestHandler() instead.
   * @deprecated
   */
  async request(t) {
    if (T.debug(
      "PHP.request() is deprecated. Please use new PHPRequestHandler() instead."
    ), !this.requestHandler)
      throw new Error("No request handler available.");
    return this.requestHandler.request(t);
  }
  /**
   * Runs PHP code.
   *
   * This low-level method directly interacts with the WebAssembly
   * PHP interpreter.
   *
   * Every time you call run(), it prepares the PHP
   * environment and:
   *
   * * Resets the internal PHP state
   * * Populates superglobals ($_SERVER, $_GET, etc.)
   * * Handles file uploads
   * * Populates input streams (stdin, argv, etc.)
   * * Sets the current working directory
   *
   * You can use run() in two primary modes:
   *
   * ### Code snippet mode
   *
   * In this mode, you pass a string containing PHP code to run.
   *
   * ```ts
   * const result = await php.run({
   * 	code: `<?php echo "Hello world!";`
   * });
   * // result.text === "Hello world!"
   * ```
   *
   * In this mode, information like `__DIR__` or `__FILE__` isn't very
   * useful because the code is not associated with any file.
   *
   * Under the hood, the PHP snippet is passed to the `zend_eval_string`
   * C function.
   *
   * ### File mode
   *
   * In the file mode, you pass a scriptPath and PHP executes a file
   * found at a that path:
   *
   * ```ts
   * await php.writeFile(
   * 	"/www/index.php",
   * 	`<?php echo "Hello world!";`
   * );
   * const result = await php.run({
   * 	scriptPath: "/www/index.php"
   * });
   * // result.text === "Hello world!"
   * ```
   *
   * In this mode, you can rely on path-related information like `__DIR__`
   * or `__FILE__`.
   *
   * Under the hood, the PHP file is executed with the `php_execute_script`
   * C function.
   *
   * The `run()` method cannot be used in conjunction with `cli()`.
   *
   * @example
   * ```js
   * const result = await php.run({
   * 	code: `<?php
   * 		$fp = fopen('php://stderr', 'w');
   * 		fwrite($fp, "Hello, world!");
   * 	`
   * });
   * // result.errors === "Hello, world!"
   * ```
   *
   * @deprecated Use stream() instead.
   * @param  request - PHP runtime options.
   */
  async run(t) {
    const e = await this.runStream(t), r = await PHPResponse.fromStreamedResponse(e);
    if (r.exitCode !== 0)
      throw new PHPExecutionFailureError(
        `PHP.run() failed with exit code ${r.exitCode}. 

=== Stdout ===
 ${r.text}

=== Stderr ===
 ${r.errors}`,
        r,
        "request"
      );
    return r;
  }
  /**
   * Runs PHP code and returns a StreamedPHPResponse object that can be used to
   * process the output incrementally.
   *
   * This low-level method directly interacts with the WebAssembly
   * PHP interpreter and provides streaming capabilities for processing
   * PHP output as it becomes available.
   *
   * Every time you call stream(), it prepares the PHP
   * environment and:
   *
   * * Resets the internal PHP state
   * * Populates superglobals ($_SERVER, $_GET, etc.)
   * * Handles file uploads
   * * Populates input streams (stdin, argv, etc.)
   * * Sets the current working directory
   *
   * You can use stream() in two primary modes:
   *
   * ### Code snippet mode
   *
   * In this mode, you pass a string containing PHP code to run.
   *
   * ```ts
   * const streamedResponse = await php.stream({
   * 	code: `<?php echo "Hello world!";`
   * });
   * // Process output incrementally
   * for await (const chunk of streamedResponse.text) {
   * 	console.log(chunk);
   * }
   * ```
   *
   * In this mode, information like `__DIR__` or `__FILE__` isn't very
   * useful because the code is not associated with any file.
   *
   * Under the hood, the PHP snippet is passed to the `zend_eval_string`
   * C function.
   *
   * ### File mode
   *
   * In the file mode, you pass a scriptPath and PHP executes a file
   * found at that path:
   *
   * ```ts
   * php.writeFile(
   * 	"/www/index.php",
   * 	`<?php echo "Hello world!";"`
   * );
   * const streamedResponse = await php.stream({
   * 	scriptPath: "/www/index.php"
   * });
   * // Process output incrementally
   * for await (const chunk of streamedResponse.text) {
   * 	console.log(chunk);
   * }
   * ```
   *
   * In this mode, you can rely on path-related information like `__DIR__`
   * or `__FILE__`.
   *
   * Under the hood, the PHP file is executed with the `php_execute_script`
   * C function.
   *
   * The `stream()` method cannot be used in conjunction with `cli()`.
   *
   * @example
   * ```js
   * const streamedResponse = await php.stream({
   * 	code: `<?php
   * 		for ($i = 0; $i < 5; $i++) {
   * 			echo "Line $i\n";
   * 			flush();
   * 		}
   * 	`
   * });
   *
   * // Process output as it becomes available
   * for await (const chunk of streamedResponse.text) {
   * 	console.log('Received:', chunk);
   * }
   *
   * // Get the final exit code
   * const exitCode = await streamedResponse.exitCode;
   * console.log('Exit code:', exitCode);
   * ```
   *
   * @see run() – a synchronous version of this method.
   * @param request - PHP runtime options.
   * @returns A StreamedPHPResponse object.
   */
  async runStream(t) {
    const e = await this.semaphore.acquire();
    let r;
    const n2 = v3(this, y, we).call(this, async () => {
      if (u(this, z2) || (await this[__private__dont__use].ccall(
        "php_wasm_init",
        null,
        [],
        [],
        {
          isAsync: true
        }
      ), x2(this, z2, true)), t.scriptPath && !this.fileExists(t.scriptPath))
        throw new Error(
          `The script path "${t.scriptPath}" does not exist.`
        );
      v3(this, y, xe).call(this, t.relativeUri || ""), v3(this, y, be).call(this, t.method || "GET");
      const i = normalizeHeaders(t.headers || {}), o2 = i.host || "example.com:443", a = v3(this, y, Fe).call(this, o2, t.protocol || "http");
      if (v3(this, y, Se).call(this, o2), v3(this, y, ke).call(this, a), v3(this, y, Re).call(this, i), t.body && (r = v3(this, y, He).call(this, t.body)), typeof t.code == "string")
        this.writeFile("/internal/eval.php", t.code), v3(this, y, ge).call(this, "/internal/eval.php");
      else if (typeof t.scriptPath == "string")
        v3(this, y, ge).call(this, t.scriptPath || "");
      else
        throw new TypeError(
          "The request object must have either a `code` or a `scriptPath` property."
        );
      const c4 = v3(this, y, Ee).call(this, t.$_SERVER, i, a);
      for (const d3 in c4)
        v3(this, y, Te).call(this, d3, c4[d3]);
      const l2 = t.env || {};
      for (const d3 in l2)
        v3(this, y, Pe).call(this, d3, l2[d3]);
      return await this[__private__dont__use].ccall(
        "wasm_sapi_handle_request",
        NUMBER,
        [],
        [],
        { async: true }
      );
    }), s = () => {
      if (r)
        try {
          this[__private__dont__use].free(r);
        } catch (i) {
          T.error(i);
        }
      e(), this.dispatchEvent({
        type: "request.end"
      });
    };
    return n2.then(
      (i) => (i.finished.finally(s), i),
      (i) => {
        try {
          s();
        } catch {
        } finally {
          throw i;
        }
      }
    );
  }
  /**
   * Defines a constant in the PHP runtime.
   * @param key - The name of the constant.
   * @param value - The value of the constant.
   */
  defineConstant(t, e) {
    let r = {};
    try {
      r = JSON.parse(
        this.fileExists("/internal/shared/consts.json") && this.readFileAsText("/internal/shared/consts.json") || "{}"
      );
    } catch {
    }
    this.writeFile(
      "/internal/shared/consts.json",
      JSON.stringify({
        ...r,
        [t]: e
      })
    );
  }
  /**
   * Recursively creates a directory with the given path in the PHP filesystem.
   * For example, if the path is `/root/php/data`, and `/root` already exists,
   * it will create the directories `/root/php` and `/root/php/data`.
   *
   * @param  path - The directory path to create.
   */
  mkdir(t) {
    const e = FSHelpers.mkdir(this[__private__dont__use].FS, t);
    return this.dispatchEvent({ type: "filesystem.write" }), e;
  }
  /**
   * @deprecated Use mkdir instead.
   */
  mkdirTree(t) {
    return FSHelpers.mkdir(this[__private__dont__use].FS, t);
  }
  /**
   * Reads a file from the PHP filesystem and returns it as a string.
   *
   * @throws {@link @php-wasm/universal:ErrnoError} – If the file doesn't exist.
   * @param  path - The file path to read.
   * @returns The file contents.
   */
  readFileAsText(t) {
    return FSHelpers.readFileAsText(this[__private__dont__use].FS, t);
  }
  /**
   * Reads a file from the PHP filesystem and returns it as an array buffer.
   *
   * @throws {@link @php-wasm/universal:ErrnoError} – If the file doesn't exist.
   * @param  path - The file path to read.
   * @returns The file contents.
   */
  readFileAsBuffer(t) {
    return FSHelpers.readFileAsBuffer(this[__private__dont__use].FS, t);
  }
  /**
   * Overwrites data in a file in the PHP filesystem.
   * Creates a new file if one doesn't exist yet.
   *
   * @param  path - The file path to write to.
   * @param  data - The data to write to the file.
   */
  writeFile(t, e) {
    const r = FSHelpers.writeFile(
      this[__private__dont__use].FS,
      t,
      e
    );
    return this.dispatchEvent({ type: "filesystem.write" }), r;
  }
  /**
   * Removes a file from the PHP filesystem.
   *
   * @throws {@link @php-wasm/universal:ErrnoError} – If the file doesn't exist.
   * @param  path - The file path to remove.
   */
  unlink(t) {
    const e = FSHelpers.unlink(this[__private__dont__use].FS, t);
    return this.dispatchEvent({ type: "filesystem.write" }), e;
  }
  /**
   * Moves a file or directory in the PHP filesystem to a
   * new location.
   *
   * @param fromPath The path to rename.
   * @param toPath The new path.
   */
  mv(t, e) {
    const r = FSHelpers.mv(
      this[__private__dont__use].FS,
      t,
      e
    );
    return this.dispatchEvent({ type: "filesystem.write" }), r;
  }
  /**
   * Copies a file or directory in the PHP filesystem to a
   * new location.
   *
   * @param fromPath The source path.
   * @param toPath The target path.
   */
  cp(t, e) {
    const r = FSHelpers.copyRecursive(
      this[__private__dont__use].FS,
      t,
      e
    );
    return this.dispatchEvent({ type: "filesystem.write" }), r;
  }
  /**
   * Removes a directory from the PHP filesystem.
   *
   * @param path The directory path to remove.
   * @param options Options for the removal.
   */
  rmdir(t, e = { recursive: true }) {
    const r = FSHelpers.rmdir(
      this[__private__dont__use].FS,
      t,
      e
    );
    return this.dispatchEvent({ type: "filesystem.write" }), r;
  }
  /**
   * Lists the files and directories in the given directory.
   *
   * @param  path - The directory path to list.
   * @param  options - Options for the listing.
   * @returns The list of files and directories in the given directory.
   */
  listFiles(t, e = { prependPath: false }) {
    return FSHelpers.listFiles(
      this[__private__dont__use].FS,
      t,
      e
    );
  }
  /**
   * Checks if a directory exists in the PHP filesystem.
   *
   * @param  path – The path to check.
   * @returns True if the path is a directory, false otherwise.
   */
  isDir(t) {
    return FSHelpers.isDir(this[__private__dont__use].FS, t);
  }
  /**
   * Checks if a file exists in the PHP filesystem.
   *
   * @param  path – The path to check.
   * @returns True if the path is a file, false otherwise.
   */
  isFile(t) {
    return FSHelpers.isFile(this[__private__dont__use].FS, t);
  }
  /**
   * Creates a symlink in the PHP filesystem.
   * @param target
   * @param path
   */
  symlink(t, e) {
    return FSHelpers.symlink(this[__private__dont__use].FS, t, e);
  }
  /**
   * Checks if a path is a symlink in the PHP filesystem.
   *
   * @param path
   * @returns True if the path is a symlink, false otherwise.
   */
  isSymlink(t) {
    return FSHelpers.isSymlink(this[__private__dont__use].FS, t);
  }
  /**
   * Reads the target of a symlink in the PHP filesystem.
   *
   * @param path
   * @returns The target of the symlink.
   */
  readlink(t) {
    return FSHelpers.readlink(this[__private__dont__use].FS, t);
  }
  /**
   * Resolves the real path of a file in the PHP filesystem.
   * @param path
   * @returns The real path of the file.
   */
  realpath(t) {
    return FSHelpers.realpath(this[__private__dont__use].FS, t);
  }
  /**
   * Checks if a file (or a directory) exists in the PHP filesystem.
   *
   * @param  path - The file path to check.
   * @returns True if the file exists, false otherwise.
   */
  fileExists(t) {
    return FSHelpers.fileExists(this[__private__dont__use].FS, t);
  }
  /**
   * Enables inline PHP runtime rotation after a certain number of requests
   * or an internal crash.
   */
  enableRuntimeRotation(t) {
    x2(this, k, {
      ...u(this, k),
      enabled: true,
      recreateRuntime: t.recreateRuntime,
      maxRequests: t.maxRequests ?? 400
    });
  }
  async rotateRuntime() {
    if (!u(this, k).enabled)
      throw new Error(
        "Runtime rotation is not enabled. Call enableRuntimeRotation() first."
      );
    await this.hotSwapPHPRuntime(
      await u(this, k).recreateRuntime()
    ), u(this, k).requestsMade = 0, u(this, k).needsRotating = false;
  }
  /**
   * Hot-swaps the PHP runtime for a new one without
   * interrupting the operations of this PHP instance.
   *
   * @param runtime
   */
  async hotSwapPHPRuntime(t) {
    const e = this[__private__dont__use].FS, r = this.listFiles("/").map((a) => `/${a}`), n2 = e.cwd();
    e.chdir("/");
    const s = Object.entries(u(this, W2)).map(
      ([a, c4]) => ({
        mountHandler: c4.mountHandler,
        mountPointSnapshot: snapshotMountPoint(e, a),
        vfsPath: a
      })
    ), i = Object.values(
      u(this, W2)
    ).reverse();
    for (const a of i)
      await a.unmount();
    try {
      this.exit();
    } catch {
    }
    this.initializeRuntime(t), u(this, Q) && this.setSapiName(u(this, Q));
    const o2 = this[__private__dont__use].FS;
    for (const a of r)
      a && a !== "/request" && copyMEMFSNodes(e, o2, a);
    for (const {
      mountHandler: a,
      mountPointSnapshot: c4,
      vfsPath: l2
    } of s)
      try {
        await this.mount(l2, a);
      } catch (d3) {
        if (isMissingMountSourceError(d3)) {
          restoreMountPointSnapshot(
            o2,
            l2,
            c4
          );
          continue;
        }
        if (!isMissingMountTargetPathError(d3))
          throw d3;
        this.mkdir(l2), await this.mount(l2, a);
      }
    try {
      o2.chdir(n2);
    } catch (a) {
      throw new Error(
        `Failed to restore CWD to ${n2} after PHP runtime rotation.`,
        {
          cause: a
        }
      );
    }
  }
  /**
   * Mounts a filesystem to a given path in the PHP filesystem.
   *
   * The returned unmount function removes the mount from runtime-rotation
   * tracking on success or ordinary failure. `MountStillActiveError` leaves it
   * tracked because the handler guarantees the mount remains live and retryable.
   *
   * @param  virtualFSPath - Where to mount it in the PHP virtual filesystem.
   * @param  mountHandler - The mount handler to use.
   * @return Unmount function to unmount the filesystem.
   */
  async mount(t, e) {
    const r = await e(
      this,
      this[__private__dont__use].FS,
      t
    ), n2 = {
      mountHandler: e,
      unmount: async () => {
        try {
          await r();
        } catch (s) {
          throw s instanceof MountStillActiveError || delete u(this, W2)[t], s;
        }
        delete u(this, W2)[t];
      }
    };
    return u(this, W2)[t] = n2, async () => {
      const s = u(this, W2)[t];
      (s == null ? void 0 : s.mountHandler) === e && await s.unmount();
    };
  }
  /**
   * Starts a PHP CLI session with given arguments.
   *
   * This method can only be used when PHP was compiled with the CLI SAPI
   * and it cannot be used in conjunction with `run()`.
   *
   * Once this method finishes running, the PHP instance is no
   * longer usable and should be discarded. This is because PHP
   * internally cleans up all the resources and calls exit().
   *
   * @param  argv - The arguments to pass to the CLI.
   * @returns The exit code of the CLI session.
   */
  async cli(t, e = {}) {
    if (j(t[0] ?? "") !== "php")
      return this.subProcess(t, e);
    u(this, z2) && (u(this, k).needsRotating = true);
    const r = await this.semaphore.acquire();
    return await v3(this, y, we).call(this, () => {
      const n2 = e.env || {};
      for (const [s, i] of Object.entries(n2))
        v3(this, y, Pe).call(this, s, i);
      t = [t[0], "-c", PHP_INI_PATH, ...t.slice(1)];
      for (const s of t)
        this[__private__dont__use].ccall(
          "wasm_add_cli_arg",
          null,
          [STRING],
          [s]
        );
      return this[__private__dont__use].ccall("run_cli", null, [], [], {
        async: true
      });
    }).then((n2) => (n2.exitCode.finally(r), n2)).finally(() => {
      u(this, k).needsRotating = true;
    });
  }
  /**
   * Runs an arbitrary CLI command using the spawn handler associated
   * with this PHP instance.
   *
   * @param argv
   * @param options
   * @returns StreamedPHPResponse.
   */
  async subProcess(t, e = {}) {
    const r = v3(this, y, ye).call(this, t[0], t.slice(1), {
      env: e.env,
      cwd: e.cwd ?? this.cwd()
    }), n2 = await createInvertedReadableStream();
    r.on("error", (a) => {
      safeStreamError$1(n2.controller, a);
    });
    const s = (a) => {
      try {
        n2.controller.enqueue(a);
      } catch {
        r.stderr.off("data", s);
      }
    };
    r.stderr.on("data", s);
    const i = await createInvertedReadableStream(), o2 = (a) => {
      try {
        i.controller.enqueue(a);
      } catch {
        r.stdout.off("data", o2);
      }
    };
    return r.stdout.on("data", o2), r.on("exit", () => {
      setTimeout(() => {
        try {
          n2.controller.close();
        } catch {
        }
        try {
          i.controller.close();
        } catch {
        }
      }, 0);
    }), new StreamedPHPResponse(
      // Headers stream
      new ReadableStream({
        start(a) {
          a.close();
        }
      }),
      i.stream,
      n2.stream,
      // Exit code
      new Promise((a) => {
        r.on("exit", (c4) => {
          a(c4);
        });
      })
    );
  }
  setSkipShebang(t) {
    this[__private__dont__use].ccall(
      "wasm_set_skip_shebang",
      null,
      [NUMBER],
      [t ? 1 : 0]
    );
  }
  exit(t = 0) {
    this.dispatchEvent({
      type: "runtime.beforeExit"
    });
    try {
      this[__private__dont__use]._exit(t);
    } catch {
    }
    x2(this, z2, false), x2(this, G, null), this[__private__dont__use] && (delete this[__private__dont__use].onMessage, delete this[__private__dont__use]);
  }
  [Symbol.dispose]() {
    this.exit(0);
  }
};
Q = /* @__PURE__ */ new WeakMap(), z2 = /* @__PURE__ */ new WeakMap(), G = /* @__PURE__ */ new WeakMap(), j2 = /* @__PURE__ */ new WeakMap(), J = /* @__PURE__ */ new WeakMap(), W2 = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakMap(), ne = /* @__PURE__ */ new WeakMap(), k = /* @__PURE__ */ new WeakMap(), y = /* @__PURE__ */ new WeakSet(), /**
* Routes every process spawn requested by the PHP runtime.
*
* Commands registered via setCommandSpawnHandler() are dispatched to
* their dedicated handlers; setSpawnHandler() cannot displace them.
* Every other command is delegated to the handler installed via
* setSpawnHandler().
*/
ye = function(t, e = [], r = {}) {
  const n2 = Array.isArray(t) ? t : e.length ? [t, ...e] : x(t), s = n2[0] && u(this, ne).get(j(n2[0]));
  if (s)
    return s(
      n2[0],
      n2.slice(1),
      r
    );
  if (u(this, K))
    return u(this, K).call(this, t, e, r);
  const i = new Error(
    `popen(), proc_open() are unsupported on this PHP instance. Call php.setSpawnHandler()
			and provide a callback to handle spawning processes, or disable popen(), proc_open() via php.ini.`
  );
  throw i.code = "SPAWN_UNSUPPORTED", i;
}, /**
* Prepares the $_SERVER entries for the PHP runtime.
*
* @param defaults Default entries to include in $_SERVER.
* @param headers HTTP headers to include in $_SERVER (as HTTP_ prefixed entries).
* @param port HTTP port, used to determine infer $_SERVER['HTTPS'] value if none
*             was provided.
* @returns Computed $_SERVER entries.
*/
Ee = function(t, e, r) {
  const n2 = {
    ...t || {}
  };
  n2.HTTPS = n2.HTTPS || r === 443 ? "on" : "off";
  for (const s in e) {
    let i = "HTTP_";
    ["content-type", "content-length"].includes(s.toLowerCase()) && (i = ""), n2[`${i}${s.toUpperCase().replace(/-/g, "_")}`] = e[s];
  }
  return n2;
}, xe = function(t) {
  this[__private__dont__use].ccall(
    "wasm_set_request_uri",
    null,
    [STRING],
    [t]
  );
  let e = "";
  t.includes("?") && (e = t.substring(t.indexOf("?") + 1)), this[__private__dont__use].ccall(
    "wasm_set_query_string",
    null,
    [STRING],
    [e]
  );
}, Se = function(t) {
  this[__private__dont__use].ccall(
    "wasm_set_request_host",
    null,
    [STRING],
    [t]
  );
}, ke = function(t) {
  this[__private__dont__use].ccall(
    "wasm_set_request_port",
    null,
    [NUMBER],
    [t]
  );
}, Fe = function(t, e) {
  let r;
  try {
    r = parseInt(new URL(t).port, 10);
  } catch {
  }
  return (!r || isNaN(r) || r === 80) && (r = e === "https" ? 443 : 80), r;
}, be = function(t) {
  this[__private__dont__use].ccall(
    "wasm_set_request_method",
    null,
    [STRING],
    [t]
  );
}, Re = function(t) {
  t.cookie && this[__private__dont__use].ccall(
    "wasm_set_cookies",
    null,
    [STRING],
    [t.cookie]
  ), t["content-type"] && this[__private__dont__use].ccall(
    "wasm_set_content_type",
    null,
    [STRING],
    [t["content-type"]]
  ), t["content-length"] && this[__private__dont__use].ccall(
    "wasm_set_content_length",
    null,
    [NUMBER],
    [parseInt(t["content-length"], 10)]
  );
}, He = function(t) {
  let e, r;
  typeof t == "string" ? (T.warn(
    "Passing a string as the request body is deprecated. Please use a Uint8Array instead. See https://github.com/WordPress/wordpress-playground/issues/997 for more details"
  ), r = this[__private__dont__use].lengthBytesUTF8(t), e = r + 1) : (r = t.byteLength, e = t.byteLength);
  const n2 = this[__private__dont__use].malloc(e);
  if (!n2)
    throw new Error("Could not allocate memory for the request body.");
  return typeof t == "string" ? this[__private__dont__use].stringToUTF8(
    t,
    n2,
    e + 1
  ) : this[__private__dont__use].HEAPU8.set(t, n2), this[__private__dont__use].ccall(
    "wasm_set_request_body",
    null,
    [NUMBER],
    [n2]
  ), this[__private__dont__use].ccall(
    "wasm_set_content_length",
    null,
    [NUMBER],
    [r]
  ), n2;
}, ge = function(t) {
  this[__private__dont__use].ccall(
    "wasm_set_path_translated",
    null,
    [STRING],
    [t]
  );
}, Te = function(t, e) {
  this[__private__dont__use].ccall(
    "wasm_add_SERVER_entry",
    null,
    [STRING, STRING],
    [t, e]
  );
}, Pe = function(t, e) {
  this[__private__dont__use].ccall(
    "wasm_add_ENV_entry",
    null,
    [STRING, STRING],
    [t, e]
  );
}, we = async function(t) {
  u(this, k).enabled && u(this, k).needsRotating && await this.rotateRuntime(), ++u(this, k).requestsMade, u(this, k).requestsMade >= u(this, k).maxRequests && (u(this, k).needsRotating = true);
  const e = this[__private__dont__use], r = await createInvertedReadableStream();
  e.onHeaders = (p2) => {
    a || n2 || r.controller.enqueue(p2.slice());
  };
  let n2 = false;
  const s = () => {
    n2 || (n2 = true, r.controller.close());
  }, i = await createInvertedReadableStream();
  e.onStdout = (p2) => {
    s(), !a && i.controller.enqueue(p2.slice());
  };
  const o2 = await createInvertedReadableStream();
  e.onStderr = (p2) => {
    a || o2.controller.enqueue(p2.slice());
  };
  let a = false, c4;
  const d3 = (async () => {
    var p2;
    try {
      return await Promise.race([
        t(),
        new Promise((P3, S3) => {
          var N;
          c4 = (B) => {
            isExitCode(B.error) || S3(B.error);
          }, (N = u(this, G)) == null || N.addEventListener(
            "error",
            c4,
            { once: true }
          );
        })
      ]);
    } catch (h2) {
      if (isExitCode(h2))
        return h2.status;
      safeStreamError$1(i.controller, h2), safeStreamError$1(o2.controller, h2), safeStreamError$1(r.controller, h2), a = true;
      for (const P3 in this)
        typeof this[P3] == "function" && (this[P3] = () => {
          throw new Error(
            "PHP runtime has crashed \u2013 see the earlier error for details."
          );
        });
      throw this.functionsMaybeMissingFromAsyncify = getFunctionsMaybeMissingFromAsyncify(), h2;
    } finally {
      a || (safeStreamClose$1(i.controller), safeStreamClose$1(o2.controller), s(), a = true), (p2 = u(this, G)) == null || p2.removeEventListener(
        "error",
        c4
      );
    }
  })().then(
    (p2) => (p2 !== 0 && this.dispatchEvent({
      type: "request.error",
      error: new Error(
        `PHP.run() failed with exit code ${p2}.`
      ),
      // Distinguish between PHP request and PHP-wasm errors
      source: "php-wasm"
    }), p2),
    (p2) => {
      const h2 = p2.source ?? "php-wasm";
      throw this.dispatchEvent({
        type: "request.error",
        error: p2,
        source: h2
      }), p2;
    }
  );
  return new StreamedPHPResponse(
    r.stream,
    i.stream,
    o2.stream,
    d3
  );
};
function normalizeHeaders(t) {
  const e = {};
  for (const r in t)
    e[r.toLowerCase()] = t[r];
  return e;
}
function copyMEMFSNodes(t, e, r) {
  if (getNodeType(t, r) !== "memfs" || !["memfs", "missing"].includes(getNodeType(e, r)))
    return;
  const n2 = t.lookupPath(r, { follow: false });
  if (t.isLink(n2.node.mode)) {
    const i = t.readlink(r);
    e.symlink(i, r);
    return;
  }
  if (!t.isDir(n2.node.mode)) {
    e.writeFile(r, t.readFile(r));
    return;
  }
  e.mkdirTree(r);
  const s = t.readdir(r).filter((i) => i !== "." && i !== "..");
  for (const i of s)
    copyMEMFSNodes(t, e, m(r, i));
}
function snapshotMountPoint(t, e) {
  try {
    const r = t.lookupPath(e, { follow: false });
    return t.isLink(r.node.mode) ? { kind: "symlink", target: t.readlink(e) } : t.isDir(r.node.mode) ? { kind: "directory" } : { kind: "file" };
  } catch {
    return;
  }
}
function restoreMountPointSnapshot(t, e, r) {
  if (!(!r || getNodeType(t, e) !== "missing")) {
    if (r.kind === "directory") {
      t.mkdirTree(e);
      return;
    }
    t.mkdirTree(W(e)), r.kind === "symlink" ? t.symlink(r.target, e) : t.writeFile(e, new Uint8Array());
  }
}
function isMissingMountSourceError(t) {
  return t.phpWasmMountSourceMissing === true;
}
function isMissingMountTargetPathError(t) {
  return t.errno === 44;
}
async function createInvertedReadableStream(t = {}) {
  let e;
  const r = new Promise(
    (i) => {
      e = i;
    }
  ), n2 = new ReadableStream({
    ...t,
    start(i) {
      if (e(i), t.start)
        return t.start(i);
    }
  }), s = await r;
  return {
    stream: n2,
    controller: s
  };
}
function safeStreamError$1(t, e) {
  try {
    t.error(e);
  } catch {
  }
}
function safeStreamClose$1(t) {
  try {
    t.close();
  } catch {
  }
}
var getNodeType = (t, e) => {
  try {
    return "contents" in t.lookupPath(e, { follow: true }).node ? "memfs" : (
      /**
      * Could be NODEFS, PROXYFS, etc.
      */
      "not-memfs"
    );
  } catch {
    return "missing";
  }
};
async function getPhpIniEntries(t, e, r = PHP_INI_PATH) {
  const n2 = (0, import_ini.parse)(await t.readFileAsText(r));
  if (e === void 0)
    return n2;
  const s = {};
  for (const i of e)
    s[i] = n2[i];
  return s;
}
async function setPhpIniEntries(t, e, r = PHP_INI_PATH) {
  const n2 = (0, import_ini.parse)(await t.readFileAsText(r));
  for (const [s, i] of Object.entries(e))
    i == null ? delete n2[s] : n2[s] = i;
  await t.writeFile(r, (0, import_ini.stringify)(n2));
}
async function withPHPIniValues(t, e, r) {
  const n2 = await t.readFileAsText(PHP_INI_PATH);
  try {
    return await setPhpIniEntries(t, e), await r();
  } finally {
    await t.writeFile(PHP_INI_PATH, n2);
  }
}
async function printDebugDetails(t, e) {
  e && printResponseDebugDetails(
    await PHPResponse.fromStreamedResponse(e)
  ), await prettyPrintFullStackTrace(t);
}
async function prettyPrintFullStackTrace(t) {
  let e = t, r = true;
  for (; e; )
    r || process.stderr.write(`
Caused by:

`), process.stderr.write(e.originalErrorClassName ?? e.name), process.stderr.write(": " + e.message + `
`), process.stderr.write(
      (e.stack + "").split(`
`).slice(1).join(`
`)
    ), process.stderr.write(`
`), e.response && printResponseDebugDetails(e.response), e.phpLogs && (process.stderr.write(`

==== PHP error log ====

`), process.stderr.write(e.phpLogs)), e = e.cause, r = false;
  process.stderr.write(`
`);
}
function describeError(t, e = /* @__PURE__ */ new WeakSet(), r = 0, n2 = {}) {
  return r > 10 ? "[Max error cause depth exceeded]" : t instanceof Error ? t.message ? t.message : describeErrorObject(t, e, r, {
    ...n2,
    suppressGenericErrorName: true
  }) : t && typeof t == "object" ? describeErrorObject(t, e, r, n2) : String(t);
}
function describeErrorObject(t, e, r, n2 = {}) {
  if (e.has(t))
    return "[Circular error cause]";
  e.add(t);
  const s = [];
  if (t.name && !(n2.suppressGenericErrorName && t.name === "Error") && s.push(String(t.name)), t.message && s.push(String(t.message)), t.errno !== void 0 && s.push(`errno: ${t.errno}`), t.code !== void 0 && s.push(`code: ${t.code}`), t.cause && s.push(
    `caused by: ${describeError(
      t.cause,
      e,
      r + 1,
      n2
    )}`
  ), s.length > 0)
    return s.join(" \u2014 ");
  if (typeof t.stack == "string")
    return t.stack;
  try {
    return JSON.stringify(t);
  } catch {
    return String(t);
  }
}
function printResponseDebugDetails(t) {
  process.stderr.write(
    `
    exitCode=${t.exitCode} httpStatusCode=${t.httpStatusCode} `
  );
  const e = t.headers && Object.keys(t.headers).length > 0;
  e || process.stderr.write("responseHeaders=(empty) "), t.text || process.stderr.write("stdout=(empty) "), t.errors || process.stderr.write("stderr=(empty) "), process.stderr.write(`
`), e && process.stderr.write(
    `
==== PHP response headers ====

${JSON.stringify(
      t.headers,
      null,
      2
    )}

`
  ), t.text && (process.stderr.write(`
==== PHP stdout ====

`), process.stderr.write(t.text)), t.errors && (process.stderr.write(`
==== PHP stderr ====

`), process.stderr.write(t.errors)), process.stderr.write(`
`);
}
var HttpCookieStore = class {
  constructor() {
    this.cookies = {};
  }
  rememberCookiesFromResponseHeaders(e) {
    if (e != null && e["set-cookie"])
      for (const r of e["set-cookie"])
        try {
          if (!r.includes("="))
            continue;
          const n2 = r.indexOf("="), s = r.substring(0, n2), i = r.substring(n2 + 1).split(";")[0];
          this.cookies[s] = i;
        } catch (n2) {
          T.error(n2);
        }
  }
  getCookieRequestHeader() {
    const e = [];
    for (const r in this.cookies)
      e.push(`${r}=${this.cookies[r]}`);
    return e.join("; ");
  }
};
function streamReadFileFromPHP(t, e) {
  return new ReadableStream({
    async pull(r) {
      const n2 = await t.readFileAsBuffer(e);
      r.enqueue(n2), r.close();
    }
  });
}
async function* iteratePhpFiles(t, e, {
  relativePaths: r = true,
  pathPrefix: n2,
  exceptPaths: s = []
} = {}) {
  e = c2(e);
  const i = [e];
  for (; i.length; ) {
    const o2 = i.pop();
    if (!o2)
      return;
    const a = await t.listFiles(o2);
    for (const c4 of a) {
      const l2 = `${o2}/${c4}`;
      if (s.includes(l2.substring(e.length + 1)))
        continue;
      await t.isDir(l2) ? i.push(l2) : yield new E3(
        streamReadFileFromPHP(t, l2),
        r ? m(
          n2 || "",
          l2.substring(e.length + 1)
        ) : l2
      );
    }
  }
}
function writeFilesStreamToPhp(t, e) {
  return new WritableStream({
    async write(r) {
      const n2 = m(e, r.name);
      r.type === "directory" ? await t.mkdir(n2) : (await t.mkdir(W(n2)), await t.writeFile(
        n2,
        new Uint8Array(await r.arrayBuffer())
      ));
    }
  });
}
var SinglePHPInstanceManager = class {
  constructor(e) {
    if (this.isAcquired = false, !e.php && !e.phpFactory)
      throw new Error(
        "SinglePHPInstanceManager requires either php or phpFactory"
      );
    this.php = e.php, this.phpFactory = e.phpFactory;
  }
  async getPrimaryPhp() {
    return this.php ? this.php : (this.phpPromise || (this.phpPromise = this.phpFactory().then((e) => (this.php = e, this.phpPromise = void 0, e))), this.phpPromise);
  }
  async acquirePHPInstance() {
    if (this.isAcquired)
      throw new Error(
        "The PHP instance already acquired. SinglePHPInstanceManager cannot spawn another PHP instance since, by definition, it only manages a single PHP instance."
      );
    const e = await this.getPrimaryPhp();
    return this.isAcquired = true, {
      php: e,
      reap: () => {
        this.isAcquired = false;
      }
    };
  }
  async [Symbol.asyncDispose]() {
    this.php && this.php.exit();
  }
};
var MaxPhpInstancesError = class extends Error {
  constructor(e) {
    super(
      `Requested more concurrent PHP instances than the limit (${e}).`
    ), this.name = this.constructor.name;
  }
};
var PHPProcessManager = class {
  constructor(e) {
    this.instances = [], this.idleInstances = [], this.maxPhpInstances = (e == null ? void 0 : e.maxPhpInstances) ?? 2, this.phpFactory = e == null ? void 0 : e.phpFactory, this.semaphore = new v2({
      concurrency: this.maxPhpInstances,
      timeout: (e == null ? void 0 : e.timeout) || 3e4
    });
  }
  /**
   * Get the primary PHP instance (the first one spawned).
   * If no instance exists yet, one will be spawned and marked as idle.
   */
  async getPrimaryPhp() {
    if (this.instances.length > 0)
      return this.instances[0];
    this.primaryPhpPromise || (this.primaryPhpPromise = this.spawnInstance(true));
    try {
      return await this.primaryPhpPromise;
    } finally {
      this.primaryPhpPromise = void 0;
    }
  }
  /**
   * Acquire a PHP instance for processing a request.
   *
   * Returns an idle instance from the pool, or spawns a new one if
   * the pool isn't at capacity. If all instances are busy, waits
   * until one becomes available.
   *
   * @throws {MaxPhpInstancesError} when the timeout is reached waiting
   *                                for an available instance.
   */
  async acquirePHPInstance() {
    let e;
    try {
      e = await this.semaphore.acquire();
    } catch (n2) {
      throw n2 instanceof b2 ? new MaxPhpInstancesError(this.maxPhpInstances) : n2;
    }
    const r = await this.getOrSpawnInstance();
    return {
      php: r,
      reap: () => {
        this.idleInstances.push(r), e();
      }
    };
  }
  /**
   * Get an idle instance or spawn a new one.
   */
  async getOrSpawnInstance() {
    return this.instances.length === 0 && await this.getPrimaryPhp(), this.idleInstances.length === 0 && await this.spawnInstance(false), this.idleInstances.pop();
  }
  /**
   * Spawn a new PHP instance.
   */
  async spawnInstance(e) {
    if (!this.phpFactory)
      throw new Error(
        "phpFactory must be set before spawning instances."
      );
    const r = await this.phpFactory({ isPrimary: e });
    return this.instances.push(r), this.idleInstances.push(r), r;
  }
  async [Symbol.asyncDispose]() {
    for (const e of this.instances)
      e.exit();
    this.instances = [], this.idleInstances = [];
  }
};
var PHPNextVersion = "next";
var SupportedPHPVersions = [
  "8.5",
  "8.4",
  "8.3",
  "8.2",
  "8.1",
  "8.0",
  "7.4"
];
var LatestSupportedPHPVersion = SupportedPHPVersions[0];
var SupportedPHPVersionsList = SupportedPHPVersions;
var LegacyPHPVersions = ["5.2"];
function isPHPNextVersion(t) {
  return t === PHPNextVersion;
}
function isLegacyPHPVersion(t) {
  return LegacyPHPVersions.includes(t ?? "");
}
var AllPHPVersions = [
  PHPNextVersion,
  ...SupportedPHPVersions,
  ...LegacyPHPVersions
];
var LEGACY_PHP_INI_PATH = "/internal/shared/php.ini";
var LEGACY_PHP_INI_CONTENT = [
  "auto_prepend_file=/internal/shared/auto_prepend_file.php",
  "memory_limit=256M",
  "ignore_repeated_errors = 1",
  "error_reporting = E_ALL",
  "display_errors = 1",
  "html_errors = 1",
  "display_startup_errors = On",
  "log_errors = 1",
  "always_populate_raw_post_data = -1",
  "upload_max_filesize = 2000M",
  "post_max_size = 2000M",
  "allow_url_fopen = On",
  "allow_url_include = Off",
  "session.save_path = /home/web_user",
  "implicit_flush = 1",
  "output_buffering = 0",
  "max_execution_time = 0",
  "max_input_time = -1",
  "disable_functions = ini_get_all",
  "opcache.enable = 0",
  "opcache.enable_cli = 0"
].join(`
`);
function createLegacyPhpIniPreRunStep() {
  return (t) => {
    t.FS.mkdirTree("/internal/shared"), t.FS.writeFile(LEGACY_PHP_INI_PATH, LEGACY_PHP_INI_CONTENT);
  };
}
var DEFAULT_BASE_URL = "http://example.com";
function toRelativeUrl(t) {
  return t.origin === "null" ? t.toString() : t.toString().substring(t.origin.length);
}
function removePathPrefix(t, e) {
  return !e || !t.startsWith(e) ? t : t.substring(e.length);
}
function ensurePathPrefix(t, e) {
  return !e || t.startsWith(e) ? t : e + t;
}
async function encodeAsMultipart(t) {
  const e = `----${Math.random().toString(36).slice(2)}`, r = `multipart/form-data; boundary=${e}`, n2 = new TextEncoder(), s = [];
  for (const [c4, l2] of Object.entries(t))
    s.push(`--${e}\r
`), s.push(`Content-Disposition: form-data; name="${c4}"`), l2 instanceof File && s.push(`; filename="${l2.name}"`), s.push(`\r
`), l2 instanceof File && (s.push("Content-Type: application/octet-stream"), s.push(`\r
`)), s.push(`\r
`), l2 instanceof File ? s.push(await fileToUint8Array(l2)) : s.push(l2), s.push(`\r
`);
  s.push(`--${e}--\r
`);
  const i = s.reduce((c4, l2) => c4 + l2.length, 0), o2 = new Uint8Array(i);
  let a = 0;
  for (const c4 of s)
    o2.set(
      typeof c4 == "string" ? n2.encode(c4) : c4,
      a
    ), a += c4.length;
  return { bytes: o2, contentType: r };
}
function fileToUint8Array(t) {
  return t.arrayBuffer().then((e) => new Uint8Array(e));
}
var _default = "application/octet-stream";
var asx = "video/x-ms-asf";
var atom = "application/atom+xml";
var avi = "video/x-msvideo";
var avif = "image/avif";
var bin = "application/octet-stream";
var bmp = "image/x-ms-bmp";
var cco = "application/x-cocoa";
var cjs = "application/javascript";
var css = "text/css";
var data = "application/octet-stream";
var deb = "application/octet-stream";
var der = "application/x-x509-ca-cert";
var dmg = "application/octet-stream";
var doc = "application/msword";
var docx = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
var eot = "application/vnd.ms-fontobject";
var flv = "video/x-flv";
var gif = "image/gif";
var gz = "application/gzip";
var hqx = "application/mac-binhex40";
var htc = "text/x-component";
var html = "text/html";
var ico = "image/x-icon";
var iso = "application/octet-stream";
var jad = "text/vnd.sun.j2me.app-descriptor";
var jar = "application/java-archive";
var jardiff = "application/x-java-archive-diff";
var jng = "image/x-jng";
var jnlp = "application/x-java-jnlp-file";
var jpg = "image/jpeg";
var jpeg = "image/jpeg";
var js = "application/javascript";
var json = "application/json";
var kml = "application/vnd.google-earth.kml+xml";
var kmz = "application/vnd.google-earth.kmz";
var m3u8 = "application/vnd.apple.mpegurl";
var m4a = "audio/x-m4a";
var m4v = "video/x-m4v";
var md = "text/plain";
var mid = "audio/midi";
var mjs = "application/javascript";
var mml = "text/mathml";
var mng = "video/x-mng";
var mov = "video/quicktime";
var mp3 = "audio/mpeg";
var mp4 = "video/mp4";
var mpeg = "video/mpeg";
var msi = "application/octet-stream";
var odg = "application/vnd.oasis.opendocument.graphics";
var odp = "application/vnd.oasis.opendocument.presentation";
var ods = "application/vnd.oasis.opendocument.spreadsheet";
var odt = "application/vnd.oasis.opendocument.text";
var ogg = "audio/ogg";
var otf = "font/otf";
var pdf = "application/pdf";
var pl = "application/x-perl";
var png = "image/png";
var ppt = "application/vnd.ms-powerpoint";
var pptx = "application/vnd.openxmlformats-officedocument.presentationml.presentation";
var prc = "application/x-pilot";
var ps = "application/postscript";
var ra = "audio/x-realaudio";
var rar = "application/x-rar-compressed";
var rpm = "application/x-redhat-package-manager";
var rss = "application/rss+xml";
var rtf = "application/rtf";
var run = "application/x-makeself";
var sea = "application/x-sea";
var sit = "application/x-stuffit";
var svg = "image/svg+xml";
var swf = "application/x-shockwave-flash";
var tcl = "application/x-tcl";
var tar = "application/x-tar";
var tif = "image/tiff";
var ts = "video/mp2t";
var ttf = "font/ttf";
var txt = "text/plain";
var wasm = "application/wasm";
var wbmp = "image/vnd.wap.wbmp";
var webm = "video/webm";
var webp = "image/webp";
var wml = "text/vnd.wap.wml";
var wmlc = "application/vnd.wap.wmlc";
var wmv = "video/x-ms-wmv";
var woff = "font/woff";
var woff2 = "font/woff2";
var xhtml = "application/xhtml+xml";
var xls = "application/vnd.ms-excel";
var xlsx = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
var xml = "text/xml";
var xpi = "application/x-xpinstall";
var xspf = "application/xspf+xml";
var zip = "application/zip";
var mimeTypes = {
  _default,
  "3gpp": "video/3gpp",
  "7z": "application/x-7z-compressed",
  asx,
  atom,
  avi,
  avif,
  bin,
  bmp,
  cco,
  cjs,
  css,
  data,
  deb,
  der,
  dmg,
  doc,
  docx,
  eot,
  flv,
  gif,
  gz,
  hqx,
  htc,
  html,
  ico,
  iso,
  jad,
  jar,
  jardiff,
  jng,
  jnlp,
  jpg,
  jpeg,
  js,
  json,
  kml,
  kmz,
  m3u8,
  m4a,
  m4v,
  md,
  mid,
  mjs,
  mml,
  mng,
  mov,
  mp3,
  mp4,
  mpeg,
  msi,
  odg,
  odp,
  ods,
  odt,
  ogg,
  otf,
  pdf,
  pl,
  png,
  ppt,
  pptx,
  prc,
  ps,
  ra,
  rar,
  rpm,
  rss,
  rtf,
  run,
  sea,
  sit,
  svg,
  swf,
  tcl,
  tar,
  tif,
  ts,
  ttf,
  txt,
  wasm,
  wbmp,
  webm,
  webp,
  wml,
  wmlc,
  wmv,
  woff,
  woff2,
  xhtml,
  xls,
  xlsx,
  xml,
  xpi,
  xspf,
  zip
};
var C;
var Z;
var ie;
var X;
var ee;
var I3;
var te;
var V2;
var oe;
var R;
var Me;
var le;
var Le;
var Ie;
var Ae;
var PHPRequestHandler = class {
  /**
   * The request handler needs to decide whether to serve a static asset or
   * run the PHP interpreter. For static assets it should just reuse the primary
   * PHP even if there's 50 concurrent requests to serve. However, for
   * dynamic PHP requests, it needs to grab an available interpreter.
   * Therefore, it cannot just accept PHP as an argument as serving requests
   * requires access to ProcessManager.
   *
   * @param  php    - The PHP instance.
   * @param  config - Request Handler configuration.
   */
  constructor(e) {
    _2(this, R);
    _2(this, C);
    _2(this, Z);
    _2(this, ie);
    _2(this, X);
    _2(this, ee);
    _2(this, I3);
    _2(this, te);
    _2(this, V2);
    _2(this, oe);
    const {
      documentRoot: r = "/www/",
      absoluteUrl: n2 = typeof location == "object" ? location.href : DEFAULT_BASE_URL,
      rewriteRules: s = [],
      pathAliases: i = [],
      getFileNotFoundAction: o2 = () => ({ type: "404" })
    } = e, a = (d3) => {
      d3.isDir(r) || d3.mkdir(r), d3.chdir(r), d3.requestHandler = this;
    };
    if (e.php)
      a(e.php), this.instanceManager = new SinglePHPInstanceManager({
        php: e.php
      });
    else if (e.phpFactory)
      this.instanceManager = new PHPProcessManager({
        phpFactory: async (d3) => {
          const p2 = await e.phpFactory({
            ...d3,
            requestHandler: this
          });
          return a(p2), p2;
        },
        maxPhpInstances: e.maxPhpInstances
      });
    else
      throw new Error(
        "Either php or phpFactory must be provided in the configuration."
      );
    x2(this, V2, e.cookieStore === void 0 ? new HttpCookieStore() : e.cookieStore), x2(this, C, r);
    const c4 = new URL(n2);
    x2(this, ie, c4.hostname), x2(this, X, c4.port ? Number(c4.port) : c4.protocol === "https:" ? 443 : 80), x2(this, Z, (c4.protocol || "").replace(":", ""));
    const l2 = u(this, X) !== 443 && u(this, X) !== 80;
    x2(this, ee, [
      u(this, ie),
      l2 ? `:${u(this, X)}` : ""
    ].join("")), x2(this, I3, c4.pathname.replace(/\/+$/, "")), x2(this, te, [
      `${u(this, Z)}://`,
      u(this, ee),
      u(this, I3)
    ].join("")), this.rewriteRules = s, x2(this, oe, i), this.getFileNotFoundAction = o2;
  }
  async getPrimaryPhp() {
    return await this.instanceManager.getPrimaryPhp();
  }
  /**
   * Converts a path to an absolute URL based at the PHPRequestHandler
   * root.
   *
   * @param  path The server path to convert to an absolute URL.
   * @returns The absolute URL.
   */
  pathToInternalUrl(e) {
    return e.startsWith("/") || (e = `/${e}`), `${this.absoluteUrl}${e}`;
  }
  /**
   * Converts an absolute URL based at the PHPRequestHandler to a relative path
   * without the server pathname and scope.
   *
   * @param  internalUrl An absolute URL based at the PHPRequestHandler root.
   * @returns The relative path.
   */
  internalUrlToPath(e) {
    const r = new URL(e, "https://playground.internal");
    return r.pathname.startsWith(u(this, I3)) && (r.pathname = r.pathname.slice(u(this, I3).length)), toRelativeUrl(r);
  }
  /**
   * The absolute URL of this PHPRequestHandler instance.
   */
  get absoluteUrl() {
    return u(this, te);
  }
  /**
   * The directory in the PHP filesystem where the server will look
   * for the files to serve. Default: `/var/www`.
   */
  get documentRoot() {
    return u(this, C);
  }
  /**
   * Serves the request – either by serving a static file, or by
   * dispatching it to the PHP runtime.
   *
   * The request() method mode behaves like a web server and only works if
   * the PHP was initialized with a `requestHandler` option (which the online
   * version of WordPress Playground does by default).
   *
   * In the request mode, you pass an object containing the request information
   * (method, headers, body, etc.) and the URL to request:
   *
   * ```ts
   * await client.writeFile(
   * 	'/index.php',
   * 	`<?php echo file_get_contents('php://input');`
   * );
   * const result = await client.request({
   * 	url: '/index.php',
   * 	method: 'POST',
   * 	headers: {
   * 		'Content-Type': 'text/plain',
   * 	},
   * 	body: 'Hello world!',
   * });
   * // result.text === 'Hello world!'
   * ```
   *
   * The `request()` method cannot be used in conjunction with `cli()`.
   *
   * @example
   * ```js
   * const output = await php.request({
   * 	method: 'GET',
   * 	url: '/index.php',
   * 	headers: {
   * 		'X-foo': 'bar',
   * 	},
   * 	body: {
   * 		foo: 'bar',
   * 	},
   * });
   * console.log(output.stdout); // "Hello world!"
   * ```
   *
   * @param  request - PHP Request data.
   */
  async request(e) {
    const r = await this.requestStreamed(e), n2 = await PHPResponse.fromStreamedResponse(r);
    return n2.ok() && n2.exitCode !== 0 ? new PHPResponse(
      500,
      n2.headers,
      n2.bytes,
      n2.errors,
      n2.exitCode
    ) : n2;
  }
  /**
   * Serves the request with streaming support – returns a StreamedPHPResponse
   * that allows processing the response body incrementally without buffering
   * the entire response in memory.
   *
   * This is useful for large file downloads (>2GB) that would otherwise
   * exceed JavaScript's Uint8Array size limits.
   *
   * @param request - PHP Request data.
   * @returns A StreamedPHPResponse.
   */
  async requestStreamed(e) {
    const r = looksLikeAbsoluteUrl(e.url), n2 = new URL(
      // Remove the hash part of the URL as it's not meant for the server.
      e.url.split("#")[0],
      r ? void 0 : DEFAULT_BASE_URL
    ), s = v3(this, R, Me).call(this, n2), i = await this.getPrimaryPhp(), o2 = removePathPrefix(
      /**
       * URL.pathname returns a URL-encoded path. We need to decode it
       * before using it as a filesystem path.
       */
      decodeURIComponent(s.pathname),
      u(this, I3)
    );
    let a = v3(this, R, le).call(this, o2);
    if (i.isDir(a)) {
      if (!o2.endsWith("/"))
        return StreamedPHPResponse.fromPHPResponse(
          new PHPResponse(
            301,
            { location: [`${s.pathname}/`] },
            new Uint8Array(0)
          )
        );
      for (const c4 of ["index.php", "index.html"]) {
        const l2 = m(a, c4);
        if (i.isFile(l2)) {
          a = l2, s.pathname = m(
            s.pathname,
            c4
          );
          break;
        }
      }
    }
    if (!i.isFile(a)) {
      let c4 = o2;
      for (; c4.startsWith("/") && c4 !== W(c4); ) {
        c4 = W(c4);
        const l2 = v3(this, R, le).call(this, c4);
        if (i.isFile(l2) && // Only run partial path resolution for PHP files.
        l2.endsWith(".php")) {
          a = v3(this, R, le).call(this, c4);
          break;
        }
      }
    }
    if (!i.isFile(a)) {
      const c4 = this.getFileNotFoundAction(
        s.pathname
      );
      switch (c4.type) {
        case "response":
          return StreamedPHPResponse.fromPHPResponse(
            c4.response
          );
        case "internal-redirect":
          a = m(u(this, C), c4.uri);
          break;
        case "404":
          return StreamedPHPResponse.forHttpCode(404);
        default:
          throw new Error(
            `Unsupported file-not-found action type: '${c4.type}'`
          );
      }
    }
    return i.isFile(a) ? a.endsWith(".php") ? await v3(this, R, Ie).call(this, e, n2, s, a) : StreamedPHPResponse.fromPHPResponse(
      v3(this, R, Le).call(this, i, a)
    ) : StreamedPHPResponse.forHttpCode(404);
  }
  /**
   * Computes the essential $_SERVER entries for a request.
   *
   * php_wasm.c sets some defaults, assuming it runs as a CLI script.
   * This function overrides them with the values correct in the request
   * context.
   *
   * @TODO: Consolidate the $_SERVER setting logic into a single place instead
   *        of splitting it between the C SAPI and the TypeScript code. The PHP
   *        class has a `.cli()` method that could take care of the CLI-specific
   *        $_SERVER values.
   *
   * Path and URL-related $_SERVER entries are theoretically documented
   * at https://www.php.net/manual/en/reserved.variables.server.php,
   * but that page is not very helpful in practice. Here are tables derived
   * by interacting with PHP servers:
   *
   * ## PHP Dev Server
   *
   * Setup:
   *   – `/home/adam/subdir/script.php` file contains `<?php phpinfo(); ?>`
   *   – `php -S 127.0.0.1:8041` running in `/home/adam` directory
   *   – A request is sent to `http://127.0.0.1:8041/subdir/script.php/b.php/c.php`
   *
   * Results:
   *
   * $_SERVER['REQUEST_URI']    | `/subdir/script.php/b.php/c.php`
   * $_SERVER['SCRIPT_NAME']    | `/subdir/script.php`
   * $_SERVER['SCRIPT_FILENAME']| `/home/adam/subdir/script.php`
   * $_SERVER['PATH_INFO']      | `/b.php/c.php`
   * $_SERVER['PHP_SELF']       | `/subdir/script.php/b.php/c.php`
   *
   * ## Apache – rewriting rules
   *
   * Setup:
   *   – `/var/www/html/subdir/script.php` file contains `<?php phpinfo(); ?>`
   *   – Apache is listening on port 8041
   *   – The document root is `/var/www/html`
   *   – A request is sent to `http://127.0.0.1:8041/api/v1/user/123`
   *
   * .htaccess file:
   *
   * ```apache
   * RewriteEngine On
   * RewriteRule ^api/v1/user/([0-9]+)$ /subdir/script.php?endpoint=user&id=$1 [L,QSA]
   * ```
   *
   * Results:
   *
   * ```
   * $_SERVER['REQUEST_URI']             | /api/v1/user/123
   * $_SERVER['SCRIPT_NAME']             | /subdir/script.php
   * $_SERVER['SCRIPT_FILENAME']         | /var/www/html/subdir/script.php
   * $_SERVER['PATH_INFO']               | (key not set)
   * $_SERVER['PHP_SELF']                | /subdir/script.php
   * $_SERVER['QUERY_STRING']            | endpoint=user&id=123
   * $_SERVER['REDIRECT_STATUS']         | 200
   * $_SERVER['REDIRECT_URL']            | /api/v1/user/123
   * $_SERVER['REDIRECT_QUERY_STRING']   | endpoint=user&id=123
   * === $_GET Variables ===
   * $_GET['endpoint']                   | user
   * $_GET['id']                         | 123
   * ```
   *
   * ## Apache – vanilla request
   *
   * Setup:
   *    – The same as above.
   *    – A request sent http://localhost:8041/subdir/script.php?param=value
   *
   * Results:
   *
   * ```
   * $_SERVER['REQUEST_URI']     | /subdir/script.php?param=value
   * $_SERVER['SCRIPT_NAME']     | /subdir/script.php
   * $_SERVER['SCRIPT_FILENAME'] | /var/www/html/subdir/script.php
   * $_SERVER['PATH_INFO']       | (key not set)
   * $_SERVER['PHP_SELF']        | /subdir/script.php
   * $_SERVER['REDIRECT_URL']    | (key not set)
   * $_SERVER['REDIRECT_STATUS'] | (key not set)
   * $_SERVER['QUERY_STRING']    | param=value
   * $_SERVER['REQUEST_METHOD']  | GET
   * $_SERVER['DOCUMENT_ROOT']   | /var/www/html
   *
   * === $_GET Variables ===
   * $_GET['param']              | value
   * ```
   */
  prepare_$_SERVER_superglobal(e, r, n2) {
    const s = {
      REMOTE_ADDR: "127.0.0.1",
      DOCUMENT_ROOT: u(this, C),
      HTTPS: u(this, te).startsWith("https://") ? "on" : ""
    };
    return s.REQUEST_URI = e.pathname + e.search, n2.startsWith(u(this, C)) && (s.SCRIPT_NAME = n2.substring(
      u(this, C).length
    ), s.PHP_SELF = r.pathname, s.REQUEST_URI.startsWith(s.SCRIPT_NAME) && (s.PATH_INFO = s.REQUEST_URI.substring(
      s.SCRIPT_NAME.length
    ), s.PATH_INFO.includes("?") && (s.PATH_INFO = s.PATH_INFO.substring(
      0,
      s.PATH_INFO.indexOf("?")
    )))), s.QUERY_STRING = r.search.substring(1), s;
  }
  async [Symbol.asyncDispose]() {
    await this.instanceManager[Symbol.asyncDispose]();
  }
};
C = /* @__PURE__ */ new WeakMap(), Z = /* @__PURE__ */ new WeakMap(), ie = /* @__PURE__ */ new WeakMap(), X = /* @__PURE__ */ new WeakMap(), ee = /* @__PURE__ */ new WeakMap(), I3 = /* @__PURE__ */ new WeakMap(), te = /* @__PURE__ */ new WeakMap(), V2 = /* @__PURE__ */ new WeakMap(), oe = /* @__PURE__ */ new WeakMap(), R = /* @__PURE__ */ new WeakSet(), /**
* Apply the rewrite rules to the original request URL.
*
* @param originalRequestUrl - The original request URL.
* @returns The rewritten request URL.
*/
Me = function(e) {
  const r = removePathPrefix(
    decodeURIComponent(e.pathname),
    u(this, I3)
  ), n2 = applyRewriteRules(
    r,
    this.rewriteRules
  ), s = new URL(
    m(u(this, I3), n2),
    e.toString()
  );
  for (const [i, o2] of e.searchParams.entries())
    s.searchParams.append(i, o2);
  return s;
}, /**
* Resolves a URL path to a filesystem path, checking path aliases first.
*
* If the URL path matches a configured alias prefix, the alias's
* filesystem path is used instead of the document root.
*
* @param urlPath - The URL path to resolve (e.g., '/phpmyadmin/index.php')
* @returns The resolved filesystem path
*/
le = function(e) {
  for (const r of u(this, oe))
    if (e === r.urlPrefix || e.startsWith(r.urlPrefix + "/")) {
      const n2 = e.slice(r.urlPrefix.length);
      return m(r.fsPath, n2);
    }
  return m(u(this, C), e);
}, /**
* Serves a static file from the PHP filesystem.
*
* @param  fsPath - Absolute path of the static file to serve.
* @returns The response.
*/
Le = function(e, r) {
  const n2 = e.readFileAsBuffer(r);
  return new PHPResponse(
    200,
    {
      "content-length": [`${n2.byteLength}`],
      // @TODO: Infer the content-type from the arrayBuffer instead of the
      // file path. The code below won't return the correct mime-type if the
      // extension was tampered with.
      "content-type": [inferMimeType(r)],
      "accept-ranges": ["bytes"],
      "cache-control": ["public, max-age=0"]
    },
    n2
  );
}, Ie = async function(e, r, n2, s) {
  let i;
  try {
    i = await this.instanceManager.acquirePHPInstance();
  } catch (a) {
    return a instanceof MaxPhpInstancesError ? StreamedPHPResponse.forHttpCode(502) : StreamedPHPResponse.forHttpCode(500);
  }
  let o2;
  try {
    o2 = await v3(this, R, Ae).call(this, i.php, e, r, n2, s);
  } catch (a) {
    throw i.reap(), a;
  }
  return o2.finished.finally(() => {
    i == null || i.reap();
  }), o2;
}, Ae = async function(e, r, n2, s, i) {
  let o2 = "GET";
  const a = {
    host: u(this, ee),
    ...normalizeHeaders(r.headers || {})
  };
  u(this, V2) && (a.cookie = u(this, V2).getCookieRequestHeader());
  let c4 = r.body;
  if (typeof c4 == "object" && !(c4 instanceof Uint8Array)) {
    o2 = "POST";
    const { bytes: d3, contentType: p2 } = await encodeAsMultipart(c4);
    c4 = d3, a["content-type"] = p2;
  }
  const l2 = await e.runStream({
    relativeUri: ensurePathPrefix(
      toRelativeUrl(new URL(s.toString())),
      u(this, I3)
    ),
    protocol: u(this, Z),
    method: r.method || o2,
    $_SERVER: this.prepare_$_SERVER_superglobal(
      n2,
      s,
      i
    ),
    body: c4,
    scriptPath: i,
    headers: a
  });
  if (u(this, V2)) {
    const d3 = await l2.headers;
    u(this, V2).rememberCookiesFromResponseHeaders(
      d3
    );
  }
  return l2;
};
function inferMimeType(t) {
  const e = t.split(".").pop();
  return mimeTypes[e] || mimeTypes._default;
}
function applyRewriteRules(t, e) {
  for (const r of e)
    if (new RegExp(r.match).test(t)) {
      t = t.replace(r.match, r.replacement);
      break;
    }
  return t;
}
function looksLikeAbsoluteUrl(t) {
  try {
    return new URL(t), true;
  } catch {
    return false;
  }
}
function rotatePHPRuntime({
  php: t,
  recreateRuntime: e,
  maxRequests: r = 400
}) {
  return t.enableRuntimeRotation({
    recreateRuntime: e,
    maxRequests: r
  });
}
async function writeFiles(t, e, r, { rmRoot: n2 = false } = {}) {
  const s = resolveFileTree(e, r);
  n2 && await t.isDir(e) && await t.rmdir(e, { recursive: true });
  for (const [i, o2] of s)
    await t.fileExists(W(i)) || await t.mkdir(W(i)), await t.writeFile(i, o2);
}
function resolveFileTree(t, e) {
  return Object.entries(e).flatMap(([r, n2]) => {
    const s = I(r, t);
    if (!s)
      throw new Error(
        `Invalid file tree path ${JSON.stringify(
          r
        )}: it must resolve inside ${JSON.stringify(t)}.`
      );
    return n2 instanceof Uint8Array || typeof n2 == "string" ? [[s, n2]] : resolveFileTree(s, n2);
  });
}
var schema12 = {
  properties: {
    name: { type: "string" },
    version: { type: "string" },
    mode: { type: "string", const: "php-extension" },
    loadWithIniDirective: {
      $ref: "#/definitions/PHPExtensionLoadDirective",
      description: "The first directive of the generated startup `.ini` file. Defaults to `extension`; use `zend_extension` for Zend extensions like Xdebug. Use `false` to stage the `.so` without registering it in php.ini."
    },
    iniEntries: {
      type: "object",
      additionalProperties: { type: "string" },
      description: "Additional `key=value` lines for the generated startup `.ini` file."
    },
    env: {
      type: "object",
      additionalProperties: { type: "string" },
      description: "Environment variables added before the extension is loaded."
    },
    extensionDir: {
      type: "string",
      description: "VFS directory where PHP.wasm writes the extension `.so` file and its per-extension ini file. Defaults to `PHP_EXTENSIONS_DIR`."
    },
    artifacts: {
      type: "array",
      items: {
        type: "object",
        properties: {
          phpVersion: {
            type: "string",
            description: "PHP major/minor version, e.g. `8.4`."
          },
          sourcePath: {
            type: "string",
            description: "Relative to the manifest URL/base URL, or an absolute URL."
          },
          extraFiles: {
            $ref: "#/definitions/PHPExtensionManifestExtraFiles",
            description: "URL-backed files needed only by this artifact."
          }
        },
        required: ["phpVersion", "sourcePath"],
        additionalProperties: false
      }
    },
    extraFiles: {
      $ref: "#/definitions/PHPExtensionManifestExtraFiles",
      description: "URL-backed files shared by every artifact in this manifest."
    }
  }
};
var schema15 = {
  properties: {
    nodes: {
      items: {
        properties: {
          type: {
            enum: ["file", "directory"]
          }
        }
      }
    }
  }
};
var func2 = Object.prototype.hasOwnProperty;
var schema14 = {
  enum: ["extension", "zend_extension"]
};
function validate12(t, { instancePath: e = "", parentData: r, parentDataProperty: n2, rootData: s = t } = {}) {
  let i = null, o2 = 0;
  const a = o2;
  let c4 = false;
  const l2 = o2;
  if (typeof t != "string") {
    const p2 = {
      instancePath: e,
      schemaPath: "#/definitions/PHPExtensionIniDirective/type",
      keyword: "type",
      params: { type: "string" },
      message: "must be string"
    };
    i === null ? i = [p2] : i.push(p2), o2++;
  }
  if (!(t === "extension" || t === "zend_extension")) {
    const p2 = {
      instancePath: e,
      schemaPath: "#/definitions/PHPExtensionIniDirective/enum",
      keyword: "enum",
      params: { allowedValues: schema14.enum },
      message: "must be equal to one of the allowed values"
    };
    i === null ? i = [p2] : i.push(p2), o2++;
  }
  var d3 = l2 === o2;
  if (c4 = c4 || d3, !c4) {
    const p2 = o2;
    if (typeof t != "boolean") {
      const P3 = {
        instancePath: e,
        schemaPath: "#/anyOf/1/type",
        keyword: "type",
        params: { type: "boolean" },
        message: "must be boolean"
      };
      i === null ? i = [P3] : i.push(P3), o2++;
    }
    if (t !== false) {
      const P3 = {
        instancePath: e,
        schemaPath: "#/anyOf/1/const",
        keyword: "const",
        params: { allowedValue: false },
        message: "must be equal to constant"
      };
      i === null ? i = [P3] : i.push(P3), o2++;
    }
    var d3 = p2 === o2;
    c4 = c4 || d3;
  }
  if (c4)
    o2 = a, i !== null && (a ? i.length = a : i = null);
  else {
    const p2 = {
      instancePath: e,
      schemaPath: "#/anyOf",
      keyword: "anyOf",
      params: {},
      message: "must match a schema in anyOf"
    };
    return i === null ? i = [p2] : i.push(p2), o2++, validate12.errors = i, false;
  }
  return validate12.errors = i, o2 === 0;
}
function validate11(t, { instancePath: e = "", parentData: r, parentDataProperty: n2, rootData: s = t } = {}) {
  let i = null, o2 = 0;
  if (o2 === 0)
    if (t && typeof t == "object" && !Array.isArray(t)) {
      let M3;
      if (t.name === void 0 && (M3 = "name") || t.artifacts === void 0 && (M3 = "artifacts"))
        return validate11.errors = [
          {
            instancePath: e,
            schemaPath: "#/required",
            keyword: "required",
            params: { missingProperty: M3 },
            message: "must have required property '" + M3 + "'"
          }
        ], false;
      {
        const O = o2;
        for (const f2 in t)
          if (!func2.call(schema12.properties, f2))
            return validate11.errors = [
              {
                instancePath: e,
                schemaPath: "#/additionalProperties",
                keyword: "additionalProperties",
                params: { additionalProperty: f2 },
                message: "must NOT have additional properties"
              }
            ], false;
        if (O === o2) {
          if (t.name !== void 0) {
            const f2 = o2;
            if (typeof t.name != "string")
              return validate11.errors = [
                {
                  instancePath: e + "/name",
                  schemaPath: "#/properties/name/type",
                  keyword: "type",
                  params: { type: "string" },
                  message: "must be string"
                }
              ], false;
            var a = f2 === o2;
          } else
            var a = true;
          if (a) {
            if (t.version !== void 0) {
              const f2 = o2;
              if (typeof t.version != "string")
                return validate11.errors = [
                  {
                    instancePath: e + "/version",
                    schemaPath: "#/properties/version/type",
                    keyword: "type",
                    params: { type: "string" },
                    message: "must be string"
                  }
                ], false;
              var a = f2 === o2;
            } else
              var a = true;
            if (a) {
              if (t.mode !== void 0) {
                let f2 = t.mode;
                const b3 = o2;
                if (typeof f2 != "string")
                  return validate11.errors = [
                    {
                      instancePath: e + "/mode",
                      schemaPath: "#/properties/mode/type",
                      keyword: "type",
                      params: { type: "string" },
                      message: "must be string"
                    }
                  ], false;
                if (f2 !== "php-extension")
                  return validate11.errors = [
                    {
                      instancePath: e + "/mode",
                      schemaPath: "#/properties/mode/const",
                      keyword: "const",
                      params: {
                        allowedValue: "php-extension"
                      },
                      message: "must be equal to constant"
                    }
                  ], false;
                var a = b3 === o2;
              } else
                var a = true;
              if (a) {
                if (t.loadWithIniDirective !== void 0) {
                  const f2 = o2;
                  validate12(t.loadWithIniDirective, {
                    instancePath: e + "/loadWithIniDirective",
                    parentData: t,
                    parentDataProperty: "loadWithIniDirective",
                    rootData: s
                  }) || (i = i === null ? validate12.errors : i.concat(
                    validate12.errors
                  ), o2 = i.length);
                  var a = f2 === o2;
                } else
                  var a = true;
                if (a) {
                  if (t.iniEntries !== void 0) {
                    let f2 = t.iniEntries;
                    const b3 = o2;
                    if (o2 === b3)
                      if (f2 && typeof f2 == "object" && !Array.isArray(f2))
                        for (const U2 in f2) {
                          const m2 = o2;
                          if (typeof f2[U2] != "string")
                            return validate11.errors = [
                              {
                                instancePath: e + "/iniEntries/" + U2.replace(
                                  /~/g,
                                  "~0"
                                ).replace(
                                  /\//g,
                                  "~1"
                                ),
                                schemaPath: "#/properties/iniEntries/additionalProperties/type",
                                keyword: "type",
                                params: {
                                  type: "string"
                                },
                                message: "must be string"
                              }
                            ], false;
                          var c4 = m2 === o2;
                          if (!c4)
                            break;
                        }
                      else
                        return validate11.errors = [
                          {
                            instancePath: e + "/iniEntries",
                            schemaPath: "#/properties/iniEntries/type",
                            keyword: "type",
                            params: {
                              type: "object"
                            },
                            message: "must be object"
                          }
                        ], false;
                    var a = b3 === o2;
                  } else
                    var a = true;
                  if (a) {
                    if (t.env !== void 0) {
                      let f2 = t.env;
                      const b3 = o2;
                      if (o2 === b3)
                        if (f2 && typeof f2 == "object" && !Array.isArray(f2))
                          for (const U2 in f2) {
                            const m2 = o2;
                            if (typeof f2[U2] != "string")
                              return validate11.errors = [
                                {
                                  instancePath: e + "/env/" + U2.replace(
                                    /~/g,
                                    "~0"
                                  ).replace(
                                    /\//g,
                                    "~1"
                                  ),
                                  schemaPath: "#/properties/env/additionalProperties/type",
                                  keyword: "type",
                                  params: {
                                    type: "string"
                                  },
                                  message: "must be string"
                                }
                              ], false;
                            var l2 = m2 === o2;
                            if (!l2)
                              break;
                          }
                        else
                          return validate11.errors = [
                            {
                              instancePath: e + "/env",
                              schemaPath: "#/properties/env/type",
                              keyword: "type",
                              params: {
                                type: "object"
                              },
                              message: "must be object"
                            }
                          ], false;
                      var a = b3 === o2;
                    } else
                      var a = true;
                    if (a) {
                      if (t.extensionDir !== void 0) {
                        const f2 = o2;
                        if (typeof t.extensionDir != "string")
                          return validate11.errors = [
                            {
                              instancePath: e + "/extensionDir",
                              schemaPath: "#/properties/extensionDir/type",
                              keyword: "type",
                              params: {
                                type: "string"
                              },
                              message: "must be string"
                            }
                          ], false;
                        var a = f2 === o2;
                      } else
                        var a = true;
                      if (a) {
                        if (t.artifacts !== void 0) {
                          let f2 = t.artifacts;
                          const b3 = o2;
                          if (o2 === b3)
                            if (Array.isArray(f2)) {
                              var d3 = true;
                              const U2 = f2.length;
                              for (let m2 = 0; m2 < U2; m2++) {
                                let w3 = f2[m2];
                                const q = o2;
                                if (o2 === q)
                                  if (w3 && typeof w3 == "object" && !Array.isArray(
                                    w3
                                  )) {
                                    let $;
                                    if (w3.phpVersion === void 0 && ($ = "phpVersion") || w3.sourcePath === void 0 && ($ = "sourcePath"))
                                      return validate11.errors = [
                                        {
                                          instancePath: e + "/artifacts/" + m2,
                                          schemaPath: "#/properties/artifacts/items/required",
                                          keyword: "required",
                                          params: {
                                            missingProperty: $
                                          },
                                          message: "must have required property '" + $ + "'"
                                        }
                                      ], false;
                                    {
                                      const H2 = o2;
                                      for (const g3 in w3)
                                        if (!(g3 === "phpVersion" || g3 === "sourcePath" || g3 === "extraFiles"))
                                          return validate11.errors = [
                                            {
                                              instancePath: e + "/artifacts/" + m2,
                                              schemaPath: "#/properties/artifacts/items/additionalProperties",
                                              keyword: "additionalProperties",
                                              params: {
                                                additionalProperty: g3
                                              },
                                              message: "must NOT have additional properties"
                                            }
                                          ], false;
                                      if (H2 === o2) {
                                        if (w3.phpVersion !== void 0) {
                                          const g3 = o2;
                                          if (typeof w3.phpVersion != "string")
                                            return validate11.errors = [
                                              {
                                                instancePath: e + "/artifacts/" + m2 + "/phpVersion",
                                                schemaPath: "#/properties/artifacts/items/properties/phpVersion/type",
                                                keyword: "type",
                                                params: {
                                                  type: "string"
                                                },
                                                message: "must be string"
                                              }
                                            ], false;
                                          var p2 = g3 === o2;
                                        } else
                                          var p2 = true;
                                        if (p2) {
                                          if (w3.sourcePath !== void 0) {
                                            const g3 = o2;
                                            if (typeof w3.sourcePath != "string")
                                              return validate11.errors = [
                                                {
                                                  instancePath: e + "/artifacts/" + m2 + "/sourcePath",
                                                  schemaPath: "#/properties/artifacts/items/properties/sourcePath/type",
                                                  keyword: "type",
                                                  params: {
                                                    type: "string"
                                                  },
                                                  message: "must be string"
                                                }
                                              ], false;
                                            var p2 = g3 === o2;
                                          } else
                                            var p2 = true;
                                          if (p2)
                                            if (w3.extraFiles !== void 0) {
                                              let g3 = w3.extraFiles;
                                              const ae = o2;
                                              if (o2 === o2)
                                                if (g3 && typeof g3 == "object" && !Array.isArray(
                                                  g3
                                                )) {
                                                  const fe = o2;
                                                  for (const E4 in g3)
                                                    if (!(E4 === "vfsRoot" || E4 === "nodes"))
                                                      return validate11.errors = [
                                                        {
                                                          instancePath: e + "/artifacts/" + m2 + "/extraFiles",
                                                          schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/additionalProperties",
                                                          keyword: "additionalProperties",
                                                          params: {
                                                            additionalProperty: E4
                                                          },
                                                          message: "must NOT have additional properties"
                                                        }
                                                      ], false;
                                                  if (fe === o2) {
                                                    if (g3.vfsRoot !== void 0) {
                                                      const E4 = o2;
                                                      if (typeof g3.vfsRoot != "string")
                                                        return validate11.errors = [
                                                          {
                                                            instancePath: e + "/artifacts/" + m2 + "/extraFiles/vfsRoot",
                                                            schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/vfsRoot/type",
                                                            keyword: "type",
                                                            params: {
                                                              type: "string"
                                                            },
                                                            message: "must be string"
                                                          }
                                                        ], false;
                                                      var h2 = E4 === o2;
                                                    } else
                                                      var h2 = true;
                                                    if (h2)
                                                      if (g3.nodes !== void 0) {
                                                        let E4 = g3.nodes;
                                                        const ce = o2;
                                                        if (o2 === ce)
                                                          if (Array.isArray(
                                                            E4
                                                          )) {
                                                            var P3 = true;
                                                            const Ne = E4.length;
                                                            for (let A3 = 0; A3 < Ne; A3++) {
                                                              let L = E4[A3];
                                                              const _e = o2;
                                                              if (o2 === _e)
                                                                if (L && typeof L == "object" && !Array.isArray(
                                                                  L
                                                                )) {
                                                                  let he;
                                                                  if (L.vfsPath === void 0 && (he = "vfsPath"))
                                                                    return validate11.errors = [
                                                                      {
                                                                        instancePath: e + "/artifacts/" + m2 + "/extraFiles/nodes/" + A3,
                                                                        schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/items/required",
                                                                        keyword: "required",
                                                                        params: {
                                                                          missingProperty: he
                                                                        },
                                                                        message: "must have required property '" + he + "'"
                                                                      }
                                                                    ], false;
                                                                  {
                                                                    const Oe = o2;
                                                                    for (const T3 in L)
                                                                      if (!(T3 === "vfsPath" || T3 === "type" || T3 === "sourcePath"))
                                                                        return validate11.errors = [
                                                                          {
                                                                            instancePath: e + "/artifacts/" + m2 + "/extraFiles/nodes/" + A3,
                                                                            schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/items/additionalProperties",
                                                                            keyword: "additionalProperties",
                                                                            params: {
                                                                              additionalProperty: T3
                                                                            },
                                                                            message: "must NOT have additional properties"
                                                                          }
                                                                        ], false;
                                                                    if (Oe === o2) {
                                                                      if (L.vfsPath !== void 0) {
                                                                        const T3 = o2;
                                                                        if (typeof L.vfsPath != "string")
                                                                          return validate11.errors = [
                                                                            {
                                                                              instancePath: e + "/artifacts/" + m2 + "/extraFiles/nodes/" + A3 + "/vfsPath",
                                                                              schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/items/properties/vfsPath/type",
                                                                              keyword: "type",
                                                                              params: {
                                                                                type: "string"
                                                                              },
                                                                              message: "must be string"
                                                                            }
                                                                          ], false;
                                                                        var S3 = T3 === o2;
                                                                      } else
                                                                        var S3 = true;
                                                                      if (S3) {
                                                                        if (L.type !== void 0) {
                                                                          let T3 = L.type;
                                                                          const Ue = o2;
                                                                          if (typeof T3 != "string")
                                                                            return validate11.errors = [
                                                                              {
                                                                                instancePath: e + "/artifacts/" + m2 + "/extraFiles/nodes/" + A3 + "/type",
                                                                                schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/items/properties/type/type",
                                                                                keyword: "type",
                                                                                params: {
                                                                                  type: "string"
                                                                                },
                                                                                message: "must be string"
                                                                              }
                                                                            ], false;
                                                                          if (!(T3 === "file" || T3 === "directory"))
                                                                            return validate11.errors = [
                                                                              {
                                                                                instancePath: e + "/artifacts/" + m2 + "/extraFiles/nodes/" + A3 + "/type",
                                                                                schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/items/properties/type/enum",
                                                                                keyword: "enum",
                                                                                params: {
                                                                                  allowedValues: schema15.properties.nodes.items.properties.type.enum
                                                                                },
                                                                                message: "must be equal to one of the allowed values"
                                                                              }
                                                                            ], false;
                                                                          var S3 = Ue === o2;
                                                                        } else
                                                                          var S3 = true;
                                                                        if (S3)
                                                                          if (L.sourcePath !== void 0) {
                                                                            const T3 = o2;
                                                                            if (typeof L.sourcePath != "string")
                                                                              return validate11.errors = [
                                                                                {
                                                                                  instancePath: e + "/artifacts/" + m2 + "/extraFiles/nodes/" + A3 + "/sourcePath",
                                                                                  schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/items/properties/sourcePath/type",
                                                                                  keyword: "type",
                                                                                  params: {
                                                                                    type: "string"
                                                                                  },
                                                                                  message: "must be string"
                                                                                }
                                                                              ], false;
                                                                            var S3 = T3 === o2;
                                                                          } else
                                                                            var S3 = true;
                                                                      }
                                                                    }
                                                                  }
                                                                } else
                                                                  return validate11.errors = [
                                                                    {
                                                                      instancePath: e + "/artifacts/" + m2 + "/extraFiles/nodes/" + A3,
                                                                      schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/items/type",
                                                                      keyword: "type",
                                                                      params: {
                                                                        type: "object"
                                                                      },
                                                                      message: "must be object"
                                                                    }
                                                                  ], false;
                                                              var P3 = _e === o2;
                                                              if (!P3)
                                                                break;
                                                            }
                                                          } else
                                                            return validate11.errors = [
                                                              {
                                                                instancePath: e + "/artifacts/" + m2 + "/extraFiles/nodes",
                                                                schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/type",
                                                                keyword: "type",
                                                                params: {
                                                                  type: "array"
                                                                },
                                                                message: "must be array"
                                                              }
                                                            ], false;
                                                        var h2 = ce === o2;
                                                      } else
                                                        var h2 = true;
                                                  }
                                                } else
                                                  return validate11.errors = [
                                                    {
                                                      instancePath: e + "/artifacts/" + m2 + "/extraFiles",
                                                      schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/type",
                                                      keyword: "type",
                                                      params: {
                                                        type: "object"
                                                      },
                                                      message: "must be object"
                                                    }
                                                  ], false;
                                              var p2 = ae === o2;
                                            } else
                                              var p2 = true;
                                        }
                                      }
                                    }
                                  } else
                                    return validate11.errors = [
                                      {
                                        instancePath: e + "/artifacts/" + m2,
                                        schemaPath: "#/properties/artifacts/items/type",
                                        keyword: "type",
                                        params: {
                                          type: "object"
                                        },
                                        message: "must be object"
                                      }
                                    ], false;
                                var d3 = q === o2;
                                if (!d3)
                                  break;
                              }
                            } else
                              return validate11.errors = [
                                {
                                  instancePath: e + "/artifacts",
                                  schemaPath: "#/properties/artifacts/type",
                                  keyword: "type",
                                  params: {
                                    type: "array"
                                  },
                                  message: "must be array"
                                }
                              ], false;
                          var a = b3 === o2;
                        } else
                          var a = true;
                        if (a)
                          if (t.extraFiles !== void 0) {
                            let f2 = t.extraFiles;
                            const b3 = o2;
                            if (o2 === o2)
                              if (f2 && typeof f2 == "object" && !Array.isArray(
                                f2
                              )) {
                                const m2 = o2;
                                for (const w3 in f2)
                                  if (!(w3 === "vfsRoot" || w3 === "nodes"))
                                    return validate11.errors = [
                                      {
                                        instancePath: e + "/extraFiles",
                                        schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/additionalProperties",
                                        keyword: "additionalProperties",
                                        params: {
                                          additionalProperty: w3
                                        },
                                        message: "must NOT have additional properties"
                                      }
                                    ], false;
                                if (m2 === o2) {
                                  if (f2.vfsRoot !== void 0) {
                                    const w3 = o2;
                                    if (typeof f2.vfsRoot != "string")
                                      return validate11.errors = [
                                        {
                                          instancePath: e + "/extraFiles/vfsRoot",
                                          schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/vfsRoot/type",
                                          keyword: "type",
                                          params: {
                                            type: "string"
                                          },
                                          message: "must be string"
                                        }
                                      ], false;
                                    var N = w3 === o2;
                                  } else
                                    var N = true;
                                  if (N)
                                    if (f2.nodes !== void 0) {
                                      let w3 = f2.nodes;
                                      const q = o2;
                                      if (o2 === q)
                                        if (Array.isArray(
                                          w3
                                        )) {
                                          var B = true;
                                          const $ = w3.length;
                                          for (let H2 = 0; H2 < $; H2++) {
                                            let g3 = w3[H2];
                                            const ae = o2;
                                            if (o2 === ae)
                                              if (g3 && typeof g3 == "object" && !Array.isArray(
                                                g3
                                              )) {
                                                let pe;
                                                if (g3.vfsPath === void 0 && (pe = "vfsPath"))
                                                  return validate11.errors = [
                                                    {
                                                      instancePath: e + "/extraFiles/nodes/" + H2,
                                                      schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/items/required",
                                                      keyword: "required",
                                                      params: {
                                                        missingProperty: pe
                                                      },
                                                      message: "must have required property '" + pe + "'"
                                                    }
                                                  ], false;
                                                {
                                                  const fe = o2;
                                                  for (const E4 in g3)
                                                    if (!(E4 === "vfsPath" || E4 === "type" || E4 === "sourcePath"))
                                                      return validate11.errors = [
                                                        {
                                                          instancePath: e + "/extraFiles/nodes/" + H2,
                                                          schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/items/additionalProperties",
                                                          keyword: "additionalProperties",
                                                          params: {
                                                            additionalProperty: E4
                                                          },
                                                          message: "must NOT have additional properties"
                                                        }
                                                      ], false;
                                                  if (fe === o2) {
                                                    if (g3.vfsPath !== void 0) {
                                                      const E4 = o2;
                                                      if (typeof g3.vfsPath != "string")
                                                        return validate11.errors = [
                                                          {
                                                            instancePath: e + "/extraFiles/nodes/" + H2 + "/vfsPath",
                                                            schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/items/properties/vfsPath/type",
                                                            keyword: "type",
                                                            params: {
                                                              type: "string"
                                                            },
                                                            message: "must be string"
                                                          }
                                                        ], false;
                                                      var F = E4 === o2;
                                                    } else
                                                      var F = true;
                                                    if (F) {
                                                      if (g3.type !== void 0) {
                                                        let E4 = g3.type;
                                                        const ce = o2;
                                                        if (typeof E4 != "string")
                                                          return validate11.errors = [
                                                            {
                                                              instancePath: e + "/extraFiles/nodes/" + H2 + "/type",
                                                              schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/items/properties/type/type",
                                                              keyword: "type",
                                                              params: {
                                                                type: "string"
                                                              },
                                                              message: "must be string"
                                                            }
                                                          ], false;
                                                        if (!(E4 === "file" || E4 === "directory"))
                                                          return validate11.errors = [
                                                            {
                                                              instancePath: e + "/extraFiles/nodes/" + H2 + "/type",
                                                              schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/items/properties/type/enum",
                                                              keyword: "enum",
                                                              params: {
                                                                allowedValues: schema15.properties.nodes.items.properties.type.enum
                                                              },
                                                              message: "must be equal to one of the allowed values"
                                                            }
                                                          ], false;
                                                        var F = ce === o2;
                                                      } else
                                                        var F = true;
                                                      if (F)
                                                        if (g3.sourcePath !== void 0) {
                                                          const E4 = o2;
                                                          if (typeof g3.sourcePath != "string")
                                                            return validate11.errors = [
                                                              {
                                                                instancePath: e + "/extraFiles/nodes/" + H2 + "/sourcePath",
                                                                schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/items/properties/sourcePath/type",
                                                                keyword: "type",
                                                                params: {
                                                                  type: "string"
                                                                },
                                                                message: "must be string"
                                                              }
                                                            ], false;
                                                          var F = E4 === o2;
                                                        } else
                                                          var F = true;
                                                    }
                                                  }
                                                }
                                              } else
                                                return validate11.errors = [
                                                  {
                                                    instancePath: e + "/extraFiles/nodes/" + H2,
                                                    schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/items/type",
                                                    keyword: "type",
                                                    params: {
                                                      type: "object"
                                                    },
                                                    message: "must be object"
                                                  }
                                                ], false;
                                            var B = ae === o2;
                                            if (!B)
                                              break;
                                          }
                                        } else
                                          return validate11.errors = [
                                            {
                                              instancePath: e + "/extraFiles/nodes",
                                              schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/properties/nodes/type",
                                              keyword: "type",
                                              params: {
                                                type: "array"
                                              },
                                              message: "must be array"
                                            }
                                          ], false;
                                      var N = q === o2;
                                    } else
                                      var N = true;
                                }
                              } else
                                return validate11.errors = [
                                  {
                                    instancePath: e + "/extraFiles",
                                    schemaPath: "#/definitions/PHPExtensionManifestExtraFiles/type",
                                    keyword: "type",
                                    params: {
                                      type: "object"
                                    },
                                    message: "must be object"
                                  }
                                ], false;
                            var a = b3 === o2;
                          } else
                            var a = true;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    } else
      return validate11.errors = [
        {
          instancePath: e,
          schemaPath: "#/type",
          keyword: "type",
          params: { type: "object" },
          message: "must be object"
        }
      ], false;
  return validate11.errors = i, o2 === 0;
}
function validate10(t, { instancePath: e = "", parentData: r, parentDataProperty: n2, rootData: s = t } = {}) {
  let i = null, o2 = 0;
  return validate11(t, {
    instancePath: e,
    parentData: r,
    parentDataProperty: n2,
    rootData: s
  }) || (i = i === null ? validate11.errors : i.concat(validate11.errors), o2 = i.length), validate10.errors = i, o2 === 0;
}
var PHP_EXTENSIONS_DIR = "/internal/shared/extensions";
var MAX_EXTENSION_SIDECAR_FILE_REQUESTS = 5;
async function resolvePHPExtension(t) {
  const e = t.fetch ?? globalThis.fetch, r = t.source;
  let n2 = t.name, s;
  const i = {}, o2 = [];
  let a, c4, l2, d3;
  if (r.format === "so") {
    if (n2 || (n2 = r.name), !n2)
      throw new Error(
        "name is required when loading an extension from direct bytes."
      );
    s = toUint8Array(r.bytes);
  } else if (r.format === "url") {
    let F;
    try {
      F = new URL(String(r.url));
    } catch {
      throw new Error(
        `source.url must be an absolute URL when loading a PHP extension from a direct URL. Received: ${String(
          r.url
        )}`
      );
    }
    if (n2 || (n2 = r.name), !n2 && F.pathname.endsWith(".so") && (n2 = j(F.pathname).slice(0, -3)), !n2)
      throw new Error(
        "name is required when loading an extension from a direct URL."
      );
    s = await fetchBytes(e, F);
  } else {
    let F, M3;
    if ("manifest" in r ? (F = r.manifest, r.baseUrl && (M3 = new URL(String(r.baseUrl)))) : (M3 = new URL(String(r.manifestUrl)), F = await (await e(M3)).json()), !validate10(F))
      throw new Error(
        `Invalid PHP extension manifest: ${JSON.stringify(
          validate10.errors
        )}`
      );
    const O = F;
    if (!M3)
      throw new Error(
        "Manifest artifacts require a manifest URL or baseUrl so relative files can be resolved."
      );
    const f2 = O.artifacts.find(
      (m2) => m2.phpVersion === t.phpVersion
    );
    if (!f2)
      throw new Error(
        `No extension artifact found for PHP ${t.phpVersion}.`
      );
    n2 ?? (n2 = O.name), a = O.loadWithIniDirective, c4 = O.iniEntries, l2 = O.env, d3 = O.extensionDir;
    const b3 = new v2({
      concurrency: MAX_EXTENSION_SIDECAR_FILE_REQUESTS
    }), ue = [];
    for (const m2 of [O.extraFiles, f2.extraFiles])
      for (const w3 of (m2 == null ? void 0 : m2.nodes) ?? []) {
        const q = m(m2.vfsRoot ?? "", w3.vfsPath);
        if (w3.type === "directory") {
          o2.push(q);
          continue;
        }
        if (!w3.sourcePath) continue;
        const Ce = new URL(w3.sourcePath, M3);
        ue.push(
          b3.run(() => fetchBytes(e, Ce)).then(($) => {
            i[q] = $;
          })
        );
      }
    const [U2] = await Promise.all([
      fetchBytes(e, new URL(f2.sourcePath, M3)),
      ...ue
    ]);
    s = U2;
  }
  const p2 = c2(
    t.extensionDir ?? d3 ?? PHP_EXTENSIONS_DIR
  );
  t.extraFiles && (Object.assign(i, t.extraFiles.files), o2.push(...t.extraFiles.directories ?? []));
  const h2 = t.loadWithIniDirective ?? a ?? "extension", P3 = {
    ...c4,
    ...t.iniEntries
  }, S3 = m(p2, `${n2}.so`), N = createPHPExtensionIniFile({
    directive: h2,
    extensionDir: p2,
    name: n2,
    soPath: S3,
    iniEntries: P3
  }), B = {
    ...l2,
    ...t.env
  };
  return {
    soPath: S3,
    soBytes: s,
    ...N,
    extraFiles: {
      files: i,
      directories: o2
    },
    env: Object.keys(B).length ? B : void 0,
    extensionDir: p2
  };
}
function withResolvedPHPExtensions(t, e) {
  var s;
  if (!e.length)
    return t;
  const r = { ...t.ENV };
  for (const i of e) {
    if (Object.assign(r, i.env), !i.iniPath)
      continue;
    const o2 = ((s = r.PHP_INI_SCAN_DIR) == null ? void 0 : s.split(":")) ?? [];
    o2.includes(i.extensionDir) || (o2.push(i.extensionDir), r.PHP_INI_SCAN_DIR = o2.join(":"));
  }
  const n2 = t.preRun ?? [];
  return {
    ...t,
    ENV: r,
    preRun: [
      ...n2,
      (i) => {
        for (const o2 of e)
          installPHPExtensionFilesSync(i.FS, o2);
      }
    ]
  };
}
function installPHPExtensionFilesSync(t, e) {
  let r;
  if ("soPath" in e)
    r = e;
  else {
    const n2 = e.extensionDir ?? PHP_EXTENSIONS_DIR, s = e.loadWithIniDirective ?? "extension", i = m(n2, `${e.name}.so`), o2 = createPHPExtensionIniFile({
      directive: s,
      extensionDir: n2,
      name: e.name,
      soPath: i,
      iniEntries: e.iniEntries
    });
    r = {
      soPath: i,
      soBytes: toUint8Array(e.soBytes),
      ...o2,
      extraFiles: e.extraFiles,
      env: e.env,
      extensionDir: n2
    };
  }
  if (mkdirIfMissing(t, r.extensionDir), t.writeFile(r.soPath, r.soBytes), r.iniPath && r.iniContent !== void 0 && t.writeFile(r.iniPath, r.iniContent), r.extraFiles) {
    const { directories: n2 = [], files: s } = r.extraFiles;
    for (const i of n2)
      mkdirIfMissing(t, i);
    for (const [i, o2] of Object.entries(s))
      mkdirIfMissing(t, W(i)), t.writeFile(i, o2);
  }
  return r;
}
function createPHPExtensionIniFile(t) {
  if (t.directive === false)
    return {};
  const e = [
    `${t.directive}=${t.soPath}`,
    ...Object.entries(t.iniEntries ?? {}).map(
      ([r, n2]) => `${r}=${n2}`
    )
  ];
  return {
    iniPath: m(t.extensionDir, `${t.name}.ini`),
    iniContent: e.join(`
`)
  };
}
function mkdirIfMissing(t, e) {
  FSHelpers.fileExists(t, e) || t.mkdirTree(e);
}
async function fetchBytes(t, e) {
  const r = await t(e);
  if (!r.ok)
    throw new Error(`Failed to fetch ${String(e)}: ${r.status}`);
  return new Uint8Array(await r.arrayBuffer());
}
function toUint8Array(t) {
  return t instanceof Uint8Array ? t : new Uint8Array(t);
}
function isLegacyPhpInstance(t) {
  var s;
  const e = Object.getOwnPropertySymbols(t)[0], r = t[e], n2 = (s = r == null ? void 0 : r.phpVersion) == null ? void 0 : s.major;
  return typeof n2 == "number" && n2 < 7;
}
function ensureProxyFSHasMmapSupport(t) {
  const e = Object.getOwnPropertySymbols(t)[0], r = t[e], n2 = r.PROXYFS, s = r.FS;
  n2.stream_ops.mmap || (n2.stream_ops.mmap = function(i, o2, a, c4, l2) {
    if (!s.isFile(i.node.mode))
      throw new s.ErrnoError(19);
    if (a !== 0)
      throw new s.ErrnoError(22);
    const d3 = r.malloc(o2);
    if (!d3)
      throw new s.ErrnoError(48);
    const p2 = r.HEAPU8.subarray(d3, d3 + o2);
    let h2 = 0;
    for (; h2 < o2; ) {
      const P3 = i.stream_ops.read(
        i,
        p2,
        h2,
        o2 - h2,
        h2
      );
      if (P3 <= 0) break;
      h2 += P3;
    }
    if (h2 !== o2)
      throw r.free(d3), new s.ErrnoError(5);
    return { ptr: d3, allocated: true };
  }, n2.stream_ops.msync = function(i, o2, a, c4, l2) {
    return l2 & 2 || i.stream_ops.write(
      i,
      o2,
      a,
      c4,
      a,
      false
    ), 0;
  });
}
async function proxyFileSystem(t, e, r) {
  const n2 = isLegacyPhpInstance(e), s = Object.getOwnPropertySymbols(t)[0];
  for (const i of r)
    t.fileExists(i) || t.mkdir(i), e.mkdir(i), await e.mount(i, (o2) => {
      n2 || ensureProxyFSHasMmapSupport(o2);
      const a = Object.getOwnPropertySymbols(o2)[0];
      return o2[a].FS.mount(
        // @ts-ignore
        o2[a].PROXYFS,
        {
          root: i,
          // @ts-ignore
          fs: t[s].FS
        },
        i
      ), () => {
        try {
          o2[a].FS.unmount(i);
        } catch {
        }
      };
    });
  e.addEventListener("request.end", () => {
    t.dispatchEvent({ type: "proxyfs.request.end" });
  });
}
function isPathToSharedFS(t, e) {
  var i;
  const r = Object.getOwnPropertySymbols(t)[0], s = t[r].FS.lookupPath(e, { noent_okay: true });
  return ((i = s == null ? void 0 : s.node) == null ? void 0 : i.isSharedFS) ?? false;
}
function sandboxedSpawnHandlerFactory(t) {
  return S(async function(e, r, n2) {
    r.notifySpawn(), (e == null ? void 0 : e[0]) === "/bin/sh" && (e == null ? void 0 : e[1]) === "-c" && typeof e[2] == "string" && (e = x(e[2])), e[0] === "exec" && e.shift(), (e[0].endsWith(".php") || e[0].endsWith(".phar")) && e.unshift("php");
    const s = e[0].split("/").pop();
    if (e[0] === "/usr/bin/env" && e[1] === "stty" && e[2] === "size")
      r.stdout("18 140"), r.exit(0);
    else if (s === "tput" && e[1] === "cols")
      r.stdout("140"), r.exit(0);
    else if (s === "less") {
      r.on("stdin", (a) => {
        r.stdout(a);
      }), await new Promise((a) => {
        r.childProcess.stdin.on("finish", () => {
          a(true);
        });
      }), r.exit(0);
      return;
    }
    if (!["php", "ls", "pwd"].includes(s ?? "")) {
      r.exit(127);
      return;
    }
    if (!t) {
      T.warn(
        "Tried to spawn a PHP subprocess, but the sandboxed spawn handler was created without a getPHPInstance function."
      ), r.exit(127);
      return;
    }
    const { php: i, reap: o2 } = await t();
    try {
      n2.cwd && await i.chdir(n2.cwd);
      const a = await i.cwd();
      switch (s) {
        case "php": {
          const c4 = await i.cli(e, {
            env: {
              ...n2.env,
              SCRIPT_PATH: e[1],
              // Set SHELL_PIPE to 0 to ensure WP-CLI formats
              // the output as ASCII tables.
              // @see https://github.com/wp-cli/wp-cli/issues/1102
              SHELL_PIPE: "0"
            }
          });
          c4.stdout.pipeTo(
            new WritableStream({
              write(l2) {
                r.stdout(l2);
              }
            })
          ), c4.stderr.pipeTo(
            new WritableStream({
              write(l2) {
                r.stderr(l2);
              }
            })
          ), r.exit(await c4.exitCode);
          break;
        }
        case "ls": {
          const c4 = await i.listFiles(e[1] ?? a);
          for (const l2 of c4)
            r.stdout(l2 + `
`);
          await new Promise((l2) => setTimeout(l2, 10)), r.exit(0);
          break;
        }
        case "pwd": {
          r.stdout(a + `
`), await new Promise((c4) => setTimeout(c4, 10)), r.exit(0);
          break;
        }
      }
    } catch (a) {
      const c4 = a instanceof Error ? a.message + `
` + a.stack : typeof a == "object" && a !== null ? JSON.stringify(a, Object.getOwnPropertyNames(a)) : String(a);
      throw r.stderr(`[spawn error] ${c4}`), r.exit(1), a;
    } finally {
      o2();
    }
  });
}
function exposeSync(t, e, r, n2 = ["*"]) {
  return expose(t, e, n2, r.afterResponseSent);
}
function createSyncProxy(t, e = [], r) {
  return new Proxy(() => {
  }, {
    get(n2, s) {
      return s === "then" && !e.length ? {
        then: (i, o2) => o2(createSyncProxy(t, [], r))
      } : createSyncProxy(t, [...e, s], r);
    },
    set(n2, s, i) {
      const [o2, a] = toWireValue(i);
      return r.send(
        t,
        {
          type: MessageType.SET,
          path: [...e, s].map(String),
          value: o2
        },
        a
      ), true;
    },
    apply(n2, s, i) {
      if (e.at(-1) === "bind")
        return createSyncProxy(t, e.slice(0, -1), r);
      const [a, c4] = processArguments(i), l2 = r.send(
        t,
        {
          type: MessageType.APPLY,
          path: e.map(String),
          argumentList: a
        },
        c4
      );
      return fromWireValue(l2);
    },
    construct(n2, s) {
      const [i, o2] = processArguments(s), a = r.send(
        t,
        {
          type: MessageType.CONSTRUCT,
          path: e.map(String),
          argumentList: i
        },
        o2
      );
      return fromWireValue(a);
    }
  });
}
function wrapSync(t, e) {
  return createSyncProxy(t, [], e);
}
var NodeSABSyncReceiveMessageTransport = class _NodeSABSyncReceiveMessageTransport {
  static async create() {
    if (!_NodeSABSyncReceiveMessageTransport.receiveMessageOnPort)
      try {
        _NodeSABSyncReceiveMessageTransport.receiveMessageOnPort = __require("worker_threads").receiveMessageOnPort;
      } catch {
        _NodeSABSyncReceiveMessageTransport.receiveMessageOnPort = await import("worker_threads").then(
          (e) => e.receiveMessageOnPort
        );
      }
    return new _NodeSABSyncReceiveMessageTransport();
  }
  constructor() {
  }
  afterResponseSent(e) {
    const { notifyBuffer: r } = e.data;
    if (r) {
      const n2 = new Int32Array(r);
      n2[0] = 1, Atomics.notify(n2, 0);
    }
  }
  send(e, r, n2) {
    var l2;
    const s = new SharedArrayBuffer(4), i = new Int32Array(s);
    i[0] = 0;
    const o2 = generateUUID();
    if (e.postMessage(
      { ...r, id: o2, notifyBuffer: s },
      n2
    ), Atomics.wait(i, 0, 0, 5e3) === "timed-out")
      throw new Error("Timeout waiting for response");
    for (; ; ) {
      const d3 = _NodeSABSyncReceiveMessageTransport.receiveMessageOnPort(e);
      if (((l2 = d3.message) == null ? void 0 : l2.id) === o2)
        return d3.message;
      if (!d3)
        throw new Error("No response received");
    }
  }
};
var proxyMarker = /* @__PURE__ */ Symbol("Comlink.proxy");
var createEndpoint = /* @__PURE__ */ Symbol("Comlink.endpoint");
var releaseProxy = /* @__PURE__ */ Symbol("Comlink.releaseProxy");
var finalizer = /* @__PURE__ */ Symbol("Comlink.finalizer");
var throwMarker = /* @__PURE__ */ Symbol("Comlink.thrown");
var WireValueType = {
  RAW: "RAW",
  HANDLER: "HANDLER"
};
var MessageType = {
  GET: "GET",
  SET: "SET",
  APPLY: "APPLY",
  CONSTRUCT: "CONSTRUCT",
  ENDPOINT: "ENDPOINT",
  RELEASE: "RELEASE"
};
var isObject = (t) => typeof t == "object" && t !== null || typeof t == "function";
var proxyTransferHandler = {
  canHandle: (t) => isObject(t) && t[proxyMarker],
  serialize(t) {
    const { port1: e, port2: r } = new MessageChannel();
    return expose(t, e), [r, [r]];
  },
  deserialize(t) {
    return t.start(), wrap(t);
  }
};
var throwTransferHandler$1 = {
  canHandle: (t) => isObject(t) && throwMarker in t,
  serialize({ value: t }) {
    let e;
    return t instanceof Error ? e = {
      isError: true,
      value: {
        message: t.message,
        name: t.name,
        stack: t.stack
      }
    } : e = { isError: false, value: t }, [e, []];
  },
  deserialize(t) {
    throw t.isError ? Object.assign(
      new Error(t.value.message),
      t.value
    ) : t.value;
  }
};
var transferHandlers = /* @__PURE__ */ new Map([
  ["proxy", proxyTransferHandler],
  ["throw", throwTransferHandler$1]
]);
function isAllowedOrigin(t, e) {
  for (const r of t)
    if (e === r || r === "*" || r instanceof RegExp && r.test(e))
      return true;
  return false;
}
function expose(t, e = globalThis, r = ["*"], n2) {
  e.addEventListener("message", function s(i) {
    if (!i || !i.data)
      return;
    if (!isAllowedOrigin(r, i.origin)) {
      console.warn(`Invalid origin '${i.origin}' for comlink proxy`);
      return;
    }
    const { id: o2, type: a, path: c4 } = {
      path: [],
      ...i.data
    }, l2 = (i.data.argumentList || []).map(fromWireValue);
    let d3;
    try {
      const p2 = c4.slice(0, -1).reduce((P3, S3) => P3[S3], t), h2 = c4.reduce((P3, S3) => P3[S3], t);
      switch (a) {
        case MessageType.GET:
          d3 = h2;
          break;
        case MessageType.SET:
          p2[c4.slice(-1)[0]] = fromWireValue(
            i.data.value
          ), d3 = true;
          break;
        case MessageType.APPLY:
          d3 = h2.apply(p2, l2);
          break;
        case MessageType.CONSTRUCT:
          {
            const P3 = new h2(...l2);
            d3 = proxy(P3);
          }
          break;
        case MessageType.ENDPOINT:
          {
            const { port1: P3, port2: S3 } = new MessageChannel();
            expose(t, S3), d3 = transfer(P3, [P3]);
          }
          break;
        case MessageType.RELEASE:
          d3 = void 0;
          break;
        default:
          return;
      }
    } catch (p2) {
      d3 = { value: p2, [throwMarker]: 0 };
    }
    Promise.resolve(d3).catch((p2) => ({ value: p2, [throwMarker]: 0 })).then((p2) => {
      const [h2, P3] = toWireValue(p2);
      e.postMessage({ ...h2, id: o2 }, P3), a === MessageType.RELEASE && (e.removeEventListener("message", s), closeEndPoint(e), finalizer in t && typeof t[finalizer] == "function" && t[finalizer]());
    }).catch(() => {
      const [p2, h2] = toWireValue({
        value: new TypeError("Unserializable return value"),
        [throwMarker]: 0
      });
      e.postMessage({ ...p2, id: o2 }, h2);
    }).finally(() => {
      n2 == null || n2(i);
    });
  }), e.start && e.start();
}
function isMessagePort(t) {
  return t.constructor.name === "MessagePort";
}
function closeEndPoint(t) {
  isMessagePort(t) && t.close();
}
function wrap(t, e) {
  const r = /* @__PURE__ */ new Map();
  return t.addEventListener("message", function(s) {
    const { data: i } = s;
    if (!i || !i.id)
      return;
    const o2 = r.get(i.id);
    if (o2)
      try {
        o2(i);
      } finally {
        r.delete(i.id);
      }
  }), createProxy(t, r, [], e);
}
function throwIfProxyReleased(t) {
  if (t)
    throw new Error("Proxy has been released and is not useable");
}
function releaseEndpoint(t) {
  return requestResponseMessage(t, /* @__PURE__ */ new Map(), {
    type: MessageType.RELEASE
  }).then(() => {
    closeEndPoint(t);
  });
}
var proxyCounter = /* @__PURE__ */ new WeakMap();
var proxyFinalizers = "FinalizationRegistry" in globalThis && new FinalizationRegistry((t) => {
  const e = (proxyCounter.get(t) || 0) - 1;
  proxyCounter.set(t, e), e === 0 && releaseEndpoint(t);
});
function registerProxy(t, e) {
  const r = (proxyCounter.get(e) || 0) + 1;
  proxyCounter.set(e, r), proxyFinalizers && proxyFinalizers.register(t, e, t);
}
function unregisterProxy(t) {
  proxyFinalizers && proxyFinalizers.unregister(t);
}
function createProxy(t, e, r = [], n2 = function() {
}) {
  let s = false;
  const i = new Proxy(n2, {
    get(o2, a) {
      if (throwIfProxyReleased(s), a === releaseProxy)
        return () => {
          unregisterProxy(i), releaseEndpoint(t), e.clear(), s = true;
        };
      if (a === "then") {
        if (r.length === 0)
          return { then: () => i };
        const c4 = requestResponseMessage(t, e, {
          type: MessageType.GET,
          path: r.map((l2) => l2.toString())
        }).then(fromWireValue);
        return c4.then.bind(c4);
      }
      return createProxy(t, e, [...r, a]);
    },
    set(o2, a, c4) {
      throwIfProxyReleased(s);
      const [l2, d3] = toWireValue(c4);
      return requestResponseMessage(
        t,
        e,
        {
          type: MessageType.SET,
          path: [...r, a].map((p2) => p2.toString()),
          value: l2
        },
        d3
      ).then(fromWireValue);
    },
    apply(o2, a, c4) {
      throwIfProxyReleased(s);
      const l2 = r[r.length - 1];
      if (l2 === createEndpoint)
        return requestResponseMessage(t, e, {
          type: MessageType.ENDPOINT
        }).then(fromWireValue);
      if (l2 === "bind")
        return createProxy(t, e, r.slice(0, -1));
      const [d3, p2] = processArguments(c4);
      return requestResponseMessage(
        t,
        e,
        {
          type: MessageType.APPLY,
          path: r.map((h2) => h2.toString()),
          argumentList: d3
        },
        p2
      ).then(fromWireValue);
    },
    construct(o2, a) {
      throwIfProxyReleased(s);
      const [c4, l2] = processArguments(a);
      return requestResponseMessage(
        t,
        e,
        {
          type: MessageType.CONSTRUCT,
          path: r.map((d3) => d3.toString()),
          argumentList: c4
        },
        l2
      ).then(fromWireValue);
    }
  });
  return registerProxy(i, t), i;
}
function myFlat(t) {
  return Array.prototype.concat.apply([], t);
}
function processArguments(t) {
  const e = t.map(toWireValue);
  return [e.map((r) => r[0]), myFlat(e.map((r) => r[1]))];
}
var transferCache = /* @__PURE__ */ new WeakMap();
function transfer(t, e) {
  return transferCache.set(t, e), t;
}
function proxy(t) {
  return Object.assign(t, { [proxyMarker]: true });
}
function windowEndpoint(t, e = globalThis, r = "*") {
  const n2 = /* @__PURE__ */ new WeakMap();
  return {
    postMessage: (s, i) => t.postMessage(s, r, i),
    addEventListener: (s, i, o2) => {
      let a = n2.get(i);
      a || (a = (c4) => {
        c4.source === t && (typeof i == "function" ? i.call(e, c4) : i.handleEvent(c4));
      }, n2.set(i, a)), e.addEventListener(s, a, o2);
    },
    removeEventListener: (s, i, o2) => {
      const a = n2.get(i);
      a && e.removeEventListener(s, a, o2);
    }
  };
}
function toWireValue(t) {
  for (const [e, r] of transferHandlers)
    if (r.canHandle(t)) {
      const [n2, s] = r.serialize(t);
      return [
        {
          type: WireValueType.HANDLER,
          name: e,
          value: n2
        },
        s
      ];
    }
  return [
    {
      type: WireValueType.RAW,
      value: t
    },
    transferCache.get(t) || []
  ];
}
function fromWireValue(t) {
  switch (t.type) {
    case WireValueType.HANDLER:
      return transferHandlers.get(t.name).deserialize(t.value);
    case WireValueType.RAW:
      return t.value;
  }
}
function requestResponseMessage(t, e, r, n2) {
  return new Promise((s) => {
    const i = generateUUID();
    e.set(i, s), t.start && t.start(), t.postMessage({ id: i, ...r }, n2);
  });
}
function generateUUID() {
  return new Array(4).fill(0).map(
    () => Math.floor(Math.random() * Number.MAX_SAFE_INTEGER).toString(16)
  ).join("-");
}
function nodeEndpoint(t) {
  const e = /* @__PURE__ */ new WeakMap();
  return {
    postMessage: t.postMessage.bind(t),
    addEventListener: (r, n2) => {
      const s = (i) => {
        "handleEvent" in n2 ? n2.handleEvent({ data: i }) : n2({ data: i });
      };
      t.on("message", s), e.set(n2, s);
    },
    removeEventListener: (r, n2) => {
      const s = e.get(n2);
      s && (t.off("message", s), e.delete(n2));
    },
    start: t.start && t.start.bind(t)
  };
}
var proxyByListener = /* @__PURE__ */ new WeakMap();
function nodeProcessEndpoint(t) {
  const e = t || process;
  if (typeof e.send != "function")
    throw new Error(
      "IPC channel is not available. Did you forget to fork the process?"
    );
  const r = e;
  return {
    postMessage(n2, s) {
      var i;
      if (s && s.length > 0)
        throw new Error(
          "Transferable objects are not supported for nodeProcessEndpoint"
        );
      (i = r.send) == null || i.call(r, n2);
    },
    addEventListener(n2, s) {
      const i = typeof s == "function" ? (o2) => s({ data: o2 }) : (o2) => s.handleEvent({ data: o2 });
      proxyByListener.set(s, i), r.addListener(n2, i);
    },
    removeEventListener(n2, s) {
      const i = proxyByListener.get(s);
      i && (proxyByListener.delete(s), r.removeListener(n2, i));
    },
    start() {
    }
  };
}
var list = [
  // Native ES errors https://262.ecma-international.org/12.0/#sec-well-known-intrinsic-objects
  Error,
  EvalError,
  RangeError,
  ReferenceError,
  SyntaxError,
  TypeError,
  URIError,
  AggregateError,
  // Built-in errors
  globalThis.DOMException,
  // Node-specific errors
  // https://nodejs.org/api/errors.html
  globalThis.AssertionError,
  globalThis.SystemError
].filter(Boolean).map((t) => [t.name, t]);
var errorConstructors = new Map(list);
var NonError = class _NonError extends Error {
  constructor(e) {
    super(_NonError._prepareSuperMessage(e)), this.name = "NonError";
  }
  static _prepareSuperMessage(e) {
    try {
      return JSON.stringify(e);
    } catch {
      return String(e);
    }
  }
};
var errorProperties = [
  {
    property: "name",
    enumerable: false
  },
  {
    property: "message",
    enumerable: false
  },
  {
    property: "stack",
    enumerable: false
  },
  {
    property: "code",
    enumerable: true
  },
  {
    property: "cause",
    enumerable: false
  },
  {
    property: "errors",
    enumerable: false
  }
];
var toJsonWasCalled = /* @__PURE__ */ new WeakSet();
var toJSON = (t) => {
  toJsonWasCalled.add(t);
  const e = t.toJSON();
  return toJsonWasCalled.delete(t), e;
};
var newError = (t) => {
  const e = errorConstructors.get(t) ?? Error;
  return e === AggregateError ? new e([]) : new e();
};
var destroyCircular = ({
  from: t,
  seen: e,
  to: r,
  forceEnumerable: n2,
  maxDepth: s,
  depth: i,
  useToJSON: o2,
  serialize: a
}) => {
  if (r || (Array.isArray(t) ? r = [] : !a && isErrorLike(t) ? r = newError(t.name) : r = {}), e.push(t), i >= s)
    return r;
  if (o2 && typeof t.toJSON == "function" && !toJsonWasCalled.has(t))
    return toJSON(t);
  const c4 = (l2) => destroyCircular({
    from: l2,
    seen: [...e],
    forceEnumerable: n2,
    maxDepth: s,
    depth: i,
    useToJSON: o2,
    serialize: a
  });
  for (const [l2, d3] of Object.entries(t)) {
    if (d3 && d3 instanceof Uint8Array && d3.constructor.name === "Buffer") {
      r[l2] = "[object Buffer]";
      continue;
    }
    if (d3 !== null && typeof d3 == "object" && typeof d3.pipe == "function") {
      r[l2] = "[object Stream]";
      continue;
    }
    if (typeof d3 != "function") {
      if (!d3 || typeof d3 != "object") {
        try {
          r[l2] = d3;
        } catch {
        }
        continue;
      }
      if (!e.includes(t[l2])) {
        i++, r[l2] = c4(t[l2]);
        continue;
      }
      r[l2] = "[Circular]";
    }
  }
  if (a || r instanceof Error)
    for (const { property: l2, enumerable: d3 } of errorProperties)
      t[l2] !== void 0 && t[l2] !== null && Object.defineProperty(r, l2, {
        value: isErrorLike(t[l2]) || Array.isArray(t[l2]) ? c4(t[l2]) : t[l2],
        enumerable: n2 ? true : d3,
        configurable: true,
        writable: true
      });
  return r;
};
function serializeError(t, e = {}) {
  const { maxDepth: r = Number.POSITIVE_INFINITY, useToJSON: n2 = true } = e;
  return typeof t == "object" && t !== null ? destroyCircular({
    from: t,
    seen: [],
    forceEnumerable: true,
    maxDepth: r,
    depth: 0,
    useToJSON: n2,
    serialize: true
  }) : typeof t == "function" ? `[Function: ${t.name || "anonymous"}]` : t;
}
function deserializeError(t, e = {}) {
  const { maxDepth: r = Number.POSITIVE_INFINITY } = e;
  return t instanceof Error ? t : isMinimumViableSerializedError(t) ? destroyCircular({
    from: t,
    seen: [],
    to: newError(t.name),
    maxDepth: r,
    depth: 0,
    serialize: false
  }) : new NonError(t);
}
function isErrorLike(t) {
  return !!t && typeof t == "object" && typeof t.name == "string" && typeof t.message == "string" && typeof t.stack == "string";
}
function isMinimumViableSerializedError(t) {
  return !!t && typeof t == "object" && typeof t.message == "string" && !Array.isArray(t);
}
var releaseApiProxy = releaseProxy;
async function consumeAPISync(t) {
  setupTransferHandlers();
  const e = await NodeSABSyncReceiveMessageTransport.create();
  return wrapSync(t, e);
}
function consumeAPI(t, e = void 0) {
  setupTransferHandlers();
  let r;
  if (typeof process < "u" && typeof process.versions < "u" && typeof process.versions.node < "u")
    if ("postMessage" in t)
      r = nodeEndpoint(t);
    else if ("send" in t && "addListener" in t)
      r = nodeProcessEndpoint(t);
    else
      throw new Error(
        "consumeAPI: remote does not look like a Worker, MessagePort, or Process"
      );
  else if (t instanceof Worker || t instanceof MessagePort)
    r = t;
  else {
    const o2 = windowEndpoint(
      t,
      e
    ), a = wrap(o2);
    r = deferredEndpoint(
      connectWindowApiThroughMessagePort(a)
    );
  }
  const s = wrap(r), i = proxyClone(s);
  return new Proxy(i, {
    get: (o2, a) => a === "isConnected" ? async () => {
      for (; ; )
        try {
          await runWithTimeout(s.isConnected(), 200);
          break;
        } catch {
        }
    } : s[a]
  });
}
async function connectWindowApiThroughMessagePort(t) {
  for (; ; )
    try {
      return await runWithTimeout(t.isConnected(), 200), await t[createEndpoint]();
    } catch {
    }
}
function deferredEndpoint(t) {
  let e, r = false;
  const n2 = [], s = [];
  return t.then((i) => {
    e = i;
    for (const { type: o2, listener: a, options: c4 } of n2)
      e.addEventListener(o2, a, c4);
    r && e.start();
    for (const { message: o2, transfer: a } of s)
      a ? e.postMessage(o2, a) : e.postMessage(o2);
    s.length = 0;
  }), {
    postMessage(i, o2) {
      e ? o2 ? e.postMessage(i, o2) : e.postMessage(i) : s.push({ message: i, transfer: o2 });
    },
    addEventListener(i, o2, a) {
      e ? e.addEventListener(i, o2, a) : n2.push({ type: i, listener: o2, options: a });
    },
    removeEventListener(i, o2, a) {
      if (e) {
        e.removeEventListener(i, o2, a);
        return;
      }
      const c4 = n2.findIndex(
        (l2) => l2.type === i && l2.listener === o2 && l2.options === a
      );
      c4 !== -1 && n2.splice(c4, 1);
    },
    start() {
      e ? e.start() : r = true;
    }
  };
}
async function runWithTimeout(t, e) {
  return new Promise((r, n2) => {
    const s = setTimeout(n2, e);
    t.then(
      (i) => {
        clearTimeout(s), r(i);
      },
      (i) => {
        clearTimeout(s), n2(i);
      }
    );
  });
}
function exposeAPI(t, e, r) {
  const { setReady: n2, setFailed: s, exposedApi: i } = prepareForExpose(
    t,
    e
  );
  let o2;
  if (r)
    if ("addEventListener" in r)
      o2 = r;
    else if ("postMessage" in r)
      o2 = nodeEndpoint(r);
    else if ("send" in r && "addListener" in r)
      o2 = nodeProcessEndpoint(r);
    else
      throw new Error(
        "exposeAPI: targetWorker does not look like a Worker, MessagePort, or Process"
      );
  else
    o2 = typeof window < "u" ? windowEndpoint(self.parent) : void 0;
  return expose(i, o2), [n2, s, i];
}
async function exposeSyncAPI(t, e) {
  const { setReady: r, setFailed: n2, exposedApi: s } = prepareForExpose(t), i = await NodeSABSyncReceiveMessageTransport.create(), o2 = nodeEndpoint(e);
  return exposeSync(s, o2, i), [r, n2, s];
}
function prepareForExpose(t, e) {
  setupTransferHandlers();
  const r = Promise.resolve();
  let n2, s;
  const i = new Promise((c4, l2) => {
    n2 = c4, s = l2;
  }), o2 = proxyClone(t), a = new Proxy(o2, {
    get: (c4, l2) => l2 === "isConnected" ? () => r : l2 === "isReady" ? () => i : l2 in c4 ? c4[l2] : e == null ? void 0 : e[l2]
  });
  return { setReady: n2, setFailed: s, exposedApi: a };
}
var isTransferHandlersSetup = false;
function setupTransferHandlers() {
  if (isTransferHandlersSetup)
    return;
  isTransferHandlersSetup = true, transferHandlers.set("EVENT", {
    canHandle: (s) => s instanceof CustomEvent,
    serialize: (s) => [
      {
        detail: s.detail
      },
      []
    ],
    deserialize: (s) => s
  }), transferHandlers.set("FUNCTION", {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
    canHandle: (s) => typeof s == "function",
    // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
    serialize(s) {
      const { port1: i, port2: o2 } = new MessageChannel();
      return expose(s, i), [o2, [o2]];
    },
    deserialize(s) {
      return s.start(), wrap(s);
    }
  }), transferHandlers.set("MESSAGE_PORT", {
    canHandle: (s) => s instanceof MessagePort,
    serialize(s) {
      return [s, [s]];
    },
    deserialize(s) {
      return s;
    }
  });
  const t = {
    canHandle: (s) => typeof ReadableStream < "u" && s instanceof ReadableStream,
    serialize(s) {
      if (supportsTransferableStreams())
        return [{ stream: s }, [s]];
      const i = streamToPort(s);
      return [{ port: i }, [i]];
    },
    deserialize(s) {
      return s.stream || portToStream(s.port);
    }
  };
  transferHandlers.set(
    "READABLE_STREAM",
    t
  );
  const e = {
    canHandle: (s) => typeof s == "object" && s !== null && A in s && s[A] === true && "type" in s && typeof s.type == "string" && "stdin" in s && t.canHandle(s.stdin),
    serialize(s) {
      const [i, o2] = t.serialize(s.stdin);
      return [{ ...s, stdin: i }, o2];
    },
    deserialize(s) {
      return {
        ...s,
        stdin: t.deserialize(s.stdin),
        [A]: true
      };
    }
  };
  transferHandlers.set(
    "EVENT_WITH_READABLE_STDIN",
    e
  ), transferHandlers.set("PHPResponse", {
    canHandle: (s) => typeof s == "object" && s !== null && "headers" in s && "bytes" in s && "errors" in s && "exitCode" in s && "httpStatusCode" in s,
    serialize(s) {
      const i = s.toRawData(), o2 = [];
      return i.bytes.buffer.byteLength > 0 && o2.push(i.bytes.buffer), [i, o2];
    },
    deserialize(s) {
      return PHPResponse.fromRawData(s);
    }
  });
  const r = transferHandlers.get("throw"), n2 = r == null ? void 0 : r.serialize;
  r.serialize = ({ value: s }) => {
    const i = n2({ value: s });
    return s.response && (i[0].value.response = s.response), s.source && (i[0].value.source = s.source), i;
  }, transferHandlers.set("StreamedPHPResponse", {
    canHandle: (s) => s instanceof StreamedPHPResponse,
    serialize(s) {
      const i = supportsTransferableStreams(), o2 = promiseToPort(s.exitCode), a = s.getHeadersStream();
      if (i)
        return [
          {
            __type: "StreamedPHPResponse",
            headers: a,
            stdout: s.stdout,
            stderr: s.stderr,
            exitCodePort: o2
          },
          [
            a,
            s.stdout,
            s.stderr,
            o2
          ]
        ];
      const c4 = streamToPort(a), l2 = streamToPort(s.stdout), d3 = streamToPort(s.stderr);
      return [
        {
          __type: "StreamedPHPResponse",
          headersPort: c4,
          stdoutPort: l2,
          stderrPort: d3,
          exitCodePort: o2
        },
        [c4, l2, d3, o2]
      ];
    },
    deserialize(s) {
      if (s.headers && s.stdout && s.stderr) {
        const l2 = portToPromise(
          s.exitCodePort
        );
        return new StreamedPHPResponse(
          s.headers,
          s.stdout,
          s.stderr,
          l2
        );
      }
      const i = portToStream(s.headersPort), o2 = portToStream(s.stdoutPort), a = portToStream(s.stderrPort), c4 = portToPromise(s.exitCodePort);
      return new StreamedPHPResponse(i, o2, a, c4);
    }
  });
}
var _cachedSupportsTransferableStreams;
function supportsTransferableStreams() {
  if (typeof ReadableStream > "u" && (_cachedSupportsTransferableStreams = false), _cachedSupportsTransferableStreams === void 0)
    try {
      const { port1: t } = new MessageChannel(), e = new ReadableStream();
      t.postMessage(e, [e]);
      try {
        t.close();
      } catch {
      }
      _cachedSupportsTransferableStreams = true;
    } catch {
      _cachedSupportsTransferableStreams = false;
    }
  return _cachedSupportsTransferableStreams;
}
function streamToPort(t) {
  const { port1: e, port2: r } = new MessageChannel(), n2 = t.getReader(), s = (i) => {
    var o2;
    ((o2 = i.data) == null ? void 0 : o2.t) === "cancel" && n2.cancel().catch(() => {
    });
  };
  return e.addEventListener("message", s), e.start(), (async () => {
    try {
      for (; ; ) {
        const { done: i, value: o2 } = await n2.read();
        if (i) {
          try {
            e.postMessage({ t: "close" });
          } catch {
          }
          try {
            e.close();
          } catch {
          }
          break;
        }
        if (o2) {
          const a = o2.slice(), c4 = a.buffer;
          try {
            e.postMessage({ t: "chunk", b: c4 }, [
              c4
            ]);
          } catch {
            e.postMessage({
              t: "chunk",
              b: a.buffer.slice(0)
            });
          }
        }
      }
    } catch (i) {
      try {
        e.postMessage({ t: "error", m: (i == null ? void 0 : i.message) || String(i) });
      } catch {
      }
    } finally {
      e.removeEventListener("message", s);
      try {
        e.close();
      } catch {
      }
    }
  })(), r;
}
function portToStream(t) {
  return new ReadableStream({
    start(e) {
      const r = (s) => {
        const i = s.data;
        if (i)
          switch (i.t) {
            case "chunk":
              try {
                e.enqueue(new Uint8Array(i.b));
              } catch {
                n2();
              }
              break;
            case "close":
              safeStreamClose(e), n2();
              break;
            case "error":
              safeStreamError(
                e,
                new Error(i.m || "Stream error")
              ), n2();
              break;
          }
      }, n2 = () => {
        var s;
        try {
          (s = t.removeEventListener) == null || s.call(t, "message", r);
        } catch {
        }
        try {
          t.onmessage = null;
        } catch {
        }
        try {
          t.close();
        } catch {
        }
      };
      t.addEventListener ? t.addEventListener("message", r) : t.on ? t.on(
        "message",
        (s) => r({ data: s })
      ) : t.onmessage = r, typeof t.start == "function" && t.start();
    },
    cancel() {
      try {
        t.postMessage({ t: "cancel" });
      } catch {
      }
      try {
        t.close();
      } catch {
      }
    }
  });
}
function promiseToPort(t) {
  const { port1: e, port2: r } = new MessageChannel();
  return t.then((n2) => {
    try {
      e.postMessage({ t: "resolve", v: n2 });
    } catch {
    }
  }).catch((n2) => {
    try {
      e.postMessage({
        t: "reject",
        m: (n2 == null ? void 0 : n2.message) || String(n2)
      });
    } catch {
    }
  }).finally(() => {
    try {
      e.close();
    } catch {
    }
  }), r;
}
function portToPromise(t) {
  return new Promise((e, r) => {
    const n2 = (i) => {
      const o2 = i.data;
      o2 && (o2.t === "resolve" ? (s(), e(o2.v)) : o2.t === "reject" && (s(), r(new Error(o2.m || ""))));
    }, s = () => {
      var i;
      try {
        (i = t.removeEventListener) == null || i.call(t, "message", n2);
      } catch {
      }
      try {
        t.onmessage = null;
      } catch {
      }
      try {
        t.close();
      } catch {
      }
    };
    t.addEventListener ? t.addEventListener("message", n2) : t.on ? t.on(
      "message",
      (i) => n2({ data: i })
    ) : t.onmessage = n2, typeof t.start == "function" && t.start();
  });
}
var throwTransferHandler = transferHandlers.get(
  "throw"
);
var throwTransferHandlerCustom = {
  canHandle: throwTransferHandler.canHandle,
  serialize: ({ value: t }) => {
    let e;
    return t instanceof Error ? (e = {
      isError: true,
      value: serializeError(t)
    }, e.value.originalErrorClassName = t.constructor.name) : e = { isError: false, value: t }, [e, []];
  },
  deserialize: (t) => {
    if (t.isError) {
      const e = deserializeError(t.value), r = new Error("Comlink method call failed");
      let n2 = e;
      for (; n2.cause; )
        n2 = n2.cause;
      throw n2.cause = r, e;
    }
    throw t.value;
  }
};
transferHandlers.set("throw", throwTransferHandlerCustom);
function proxyClone(t) {
  return new Proxy(t, {
    get(e, r) {
      switch (typeof e[r]) {
        case "function":
          return (...n2) => e[r](...n2);
        case "object":
          return e[r] === null ? e[r] : proxyClone(e[r]);
        case "undefined":
        case "number":
        case "string":
          return e[r];
        default:
          return proxy(e[r]);
      }
    }
  });
}
function safeStreamError(t, e) {
  try {
    t.error(e);
  } catch {
  }
}
function safeStreamClose(t) {
  try {
    t.close();
  } catch {
  }
}
var MAX_ADDRESSABLE_FILE_OFFSET = BigInt(Number.MAX_SAFE_INTEGER);
var IntervalNode = class {
  constructor(e) {
    this.left = null, this.right = null, this.range = e, this.max = e.end;
  }
};
var FileLockIntervalTree = class {
  constructor() {
    this.root = null;
  }
  isEmpty() {
    return this.root === null;
  }
  /**
   * Insert a new locked range into the tree
   */
  insert(e) {
    this.root = this.insertNode(this.root, e);
  }
  /**
   * Find all ranges that overlap with the given range
   */
  findOverlapping(e) {
    const r = [];
    return this.findOverlappingRanges(this.root, e, r), r;
  }
  /**
   * Remove a lock range from the tree
   */
  remove(e) {
    this.root = this.removeNode(this.root, e);
  }
  /**
   * Find all ranges locked by the given process.
   *
   * @param pid The process ID to find locks for.
   * @returns All locked ranges for the given process.
   */
  findLocksForProcess(e) {
    const r = [];
    return this.findLocksForProcessInNode(this.root, e, r), r;
  }
  /**
   * Find the strictest existing lock type in the range lock tree.
   *
   * @returns The strictest existing lock type, or 'unlocked' if no locks exist.
   */
  findStrictestExistingLockType() {
    let e = "unlocked";
    const r = (n2) => {
      if (n2) {
        if (n2.range.type === "exclusive") {
          e = "exclusive";
          return;
        }
        n2.range.type === "shared" && (e = "shared"), r(n2.left), r(n2.right);
      }
    };
    return r(this.root), e;
  }
  insertNode(e, r) {
    return e ? (r.start < e.range.start ? e.left = this.insertNode(e.left, r) : e.right = this.insertNode(e.right, r), e.max = this.bigintMax(e.max, r.end), e) : new IntervalNode(r);
  }
  bigintMax(...e) {
    return e.reduce((r, n2) => n2 > r ? n2 : r, e[0]);
  }
  findOverlappingRanges(e, r, n2) {
    e && (this.doRangesOverlap(e.range, r) && n2.push(e.range), e.left && e.left.max >= r.start && this.findOverlappingRanges(e.left, r, n2), e.right && e.range.start <= r.end && this.findOverlappingRanges(e.right, r, n2));
  }
  doRangesOverlap(e, r) {
    return e.start < r.end && r.start < e.end;
  }
  removeNode(e, r) {
    if (!e)
      return null;
    if (this.areRangesEqual(e.range, r)) {
      if (!e.left)
        return e.right;
      if (!e.right)
        return e.left;
      const n2 = this.findMin(e.right);
      e.range = n2.range, e.right = this.removeNode(e.right, n2.range);
    } else r.start < e.range.start ? e.left = this.removeNode(e.left, r) : e.right = this.removeNode(e.right, r);
    return e.max = e.range.end, e.left && (e.max = this.bigintMax(e.max, e.left.max)), e.right && (e.max = this.bigintMax(e.max, e.right.max)), e;
  }
  findMin(e) {
    let r = e;
    for (; r.left; )
      r = r.left;
    return r;
  }
  areRangesEqual(e, r) {
    return e.start === r.start && e.end === r.end && e.pid === r.pid && e.fd === r.fd;
  }
  findLocksForProcessInNode(e, r, n2) {
    e && (e.range.pid === r && n2.push(e.range), this.findLocksForProcessInNode(e.left, r, n2), this.findLocksForProcessInNode(e.right, r, n2));
  }
};
var FileLockManagerInMemory = class {
  /**
   * Create a new FileLockManagerInMemory instance.
   *
   * @param nativeFlockSync A synchronous flock() function to lock files via the host OS.
   */
  constructor() {
    this.locks = /* @__PURE__ */ new Map();
  }
  /**
   * Lock the whole file.
   *
   * @param path The path to the file to lock. This should be the path
   *             of the file in the native filesystem.
   * @param op The whole file lock operation to perform.
   * @returns True if the lock was granted, false otherwise.
   */
  lockWholeFile(e, r) {
    if (this.locks.get(e) === void 0) {
      if (r.type === "unlock")
        return true;
      this.locks.set(e, new FileLock());
    }
    const s = this.locks.get(e).lockWholeFile(r);
    return this.forgetPathIfUnlocked(e), s;
  }
  /**
   * Lock a byte range.
   *
   * @param path The path to the file to lock. This should be the path
   *             of the file in the native filesystem.
   * @param requestedLock The byte range lock to perform.
   * @returns True if the lock was granted, false otherwise.
   */
  lockFileByteRange(e, r) {
    if (!this.locks.has(e)) {
      if (r.type === "unlocked")
        return true;
      this.locks.set(e, new FileLock());
    }
    return this.locks.get(e).lockFileByteRange(r);
  }
  /**
   * Find the first conflicting byte range lock.
   *
   * @param path The path to the file to find the conflicting lock for.
   * @param desiredLock The desired byte range lock.
   * @returns The first conflicting byte range lock, or undefined if no conflicting lock exists.
   */
  findFirstConflictingByteRangeLock(e, r) {
    const n2 = this.locks.get(e);
    if (n2 !== void 0)
      return n2.findFirstConflictingByteRangeLock(r);
  }
  /**
   * Release all locks for the given process.
   *
   * @param pid The process ID to release locks for.
   */
  releaseLocksForProcess(e) {
    for (const [r, n2] of this.locks.entries())
      n2.releaseLocksForProcess(e), this.forgetPathIfUnlocked(r);
  }
  /**
   * Release all locks for the given process and file descriptor.
   *
   * @param pid The process ID to release locks for.
   * @param fd The file descriptor to release locks for.
   * @param path The path to the file to release locks for.
   */
  releaseLocksOnFdClose(e, r, n2) {
    const s = this.locks.get(n2);
    s && (s.releaseLocksOnFdClose(e, r), this.forgetPathIfUnlocked(n2));
  }
  /**
   * Forget the path if it is unlocked.
   *
   * @param path The path to the file to forget.
   */
  forgetPathIfUnlocked(e) {
    const r = this.locks.get(e);
    r && r.isUnlocked() && this.locks.delete(e);
  }
};
var FileLock = class {
  constructor() {
    this.rangeLocks = new FileLockIntervalTree(), this.wholeFileLock = { type: "unlocked" };
  }
  /**
   * Lock the whole file.
   *
   * This method corresponds to the flock() function.
   *
   * @param op The whole file lock operation to perform.
   * @returns True if the lock was granted, false otherwise.
   */
  lockWholeFile(e) {
    if (e.type === "unlock")
      return this.wholeFileLock.type === "unlocked" || (this.wholeFileLock.type === "exclusive" && this.wholeFileLock.pid === e.pid && this.wholeFileLock.fd === e.fd ? this.wholeFileLock = { type: "unlocked" } : this.wholeFileLock.type === "shared" && this.wholeFileLock.pidFds.has(e.pid) && this.wholeFileLock.pidFds.get(e.pid).has(e.fd) && (this.wholeFileLock.pidFds.get(e.pid).delete(e.fd), this.wholeFileLock.pidFds.get(e.pid).size === 0 && this.wholeFileLock.pidFds.delete(e.pid), this.wholeFileLock.pidFds.size === 0 && (this.wholeFileLock = { type: "unlocked" }))), true;
    if (this.isThereAConflictWithRequestedWholeFileLock(e))
      return false;
    if (e.type === "exclusive")
      return this.wholeFileLock = {
        type: "exclusive",
        pid: e.pid,
        fd: e.fd
      }, true;
    if (e.type === "shared") {
      this.wholeFileLock.type !== "shared" && (this.wholeFileLock = {
        type: "shared",
        pidFds: /* @__PURE__ */ new Map()
      });
      const r = this.wholeFileLock;
      return r.pidFds.has(e.pid) || r.pidFds.set(e.pid, /* @__PURE__ */ new Set()), r.pidFds.get(e.pid).add(e.fd), true;
    }
    throw new Error(`Unexpected wholeFileLock() op: '${e.type}'`);
  }
  /**
   * Lock a byte range.
   *
   * This method corresponds to the fcntl() F_SETLK command.
   *
   * @param requestedLock The byte range lock to perform.
   * @returns True if the lock was granted, false otherwise.
   */
  lockFileByteRange(e) {
    if (e.start === e.end && (e = {
      ...e,
      end: MAX_ADDRESSABLE_FILE_OFFSET
    }), e.type === "unlocked") {
      const o2 = this.rangeLocks.findOverlapping(e).filter((a) => a.pid === e.pid);
      for (const a of o2)
        this.rangeLocks.remove(a), a.start < e.start && this.rangeLocks.insert({
          ...a,
          end: e.start
        }), a.end > e.end && this.rangeLocks.insert({
          ...a,
          start: e.end
        });
      return true;
    }
    if (this.isThereAConflictWithRequestedRangeLock(e))
      return false;
    const r = this.rangeLocks.findOverlapping(e).filter((o2) => o2.pid === e.pid);
    let n2 = e.start, s = e.end;
    for (const o2 of r)
      this.rangeLocks.remove(o2), o2.start < n2 && (n2 = o2.start), o2.end > s && (s = o2.end);
    const i = {
      ...e,
      start: n2,
      end: s
    };
    return this.rangeLocks.insert(i), true;
  }
  /**
   * Find the first conflicting byte range lock.
   *
   * This method corresponds to the fcntl() F_GETLK command.
   *
   * @param desiredLock The desired byte range lock.
   * @returns The first conflicting byte range lock, or undefined if no conflicting lock exists.
   */
  findFirstConflictingByteRangeLock(e) {
    e.start === e.end && (e = {
      ...e,
      end: MAX_ADDRESSABLE_FILE_OFFSET
    });
    const n2 = this.rangeLocks.findOverlapping(e).find(
      (i) => i.pid !== e.pid && (e.type === "exclusive" || i.type === "exclusive")
    );
    if (n2)
      return n2;
    if (this.wholeFileLock.type === "unlocked")
      return;
    if (this.wholeFileLock.type === "exclusive" || e.type === "exclusive")
      return {
        type: this.wholeFileLock.type,
        start: 0n,
        end: 0n,
        pid: -1
      };
  }
  /**
   * Release all locks for the given process.
   *
   * @param pid The process ID to release locks for.
   */
  releaseLocksForProcess(e) {
    for (const r of this.rangeLocks.findLocksForProcess(e))
      this.lockFileByteRange({
        ...r,
        type: "unlocked"
      });
    if (this.wholeFileLock.type === "exclusive" && this.wholeFileLock.pid === e)
      this.lockWholeFile({
        pid: e,
        fd: this.wholeFileLock.fd,
        type: "unlock"
      });
    else if (this.wholeFileLock.type === "shared" && this.wholeFileLock.pidFds.has(e))
      for (const r of this.wholeFileLock.pidFds.get(e))
        this.lockWholeFile({
          pid: e,
          fd: r,
          type: "unlock"
        });
  }
  /**
   * Release all locks for the given process and file descriptor.
   *
   * @param pid The process ID to release locks for.
   * @param fd The file descriptor to release locks for.
   */
  releaseLocksOnFdClose(e, r) {
    for (const n2 of this.rangeLocks.findLocksForProcess(e))
      this.lockFileByteRange({
        ...n2,
        type: "unlocked"
      });
    this.lockWholeFile({
      pid: e,
      fd: r,
      type: "unlock"
    });
  }
  /**
   * Check if the file lock is unlocked.
   *
   * @returns True if the file lock is unlocked, false otherwise.
   */
  isUnlocked() {
    return this.wholeFileLock.type === "unlocked" && this.rangeLocks.isEmpty();
  }
  /**
   * Check if a lock exists that conflicts with the requested range lock.
   *
   * @param requestedLock The desired byte range lock.
   * @returns True if a conflicting lock exists, false otherwise.
   */
  isThereAConflictWithRequestedRangeLock(e) {
    return this.findFirstConflictingByteRangeLock(e) !== void 0;
  }
  /**
   * Check if a lock exists that conflicts with the requested whole-file lock.
   *
   * @param requestedLock The desired whole-file lock.
   * @returns True if a conflicting lock exists, false otherwise.
   */
  isThereAConflictWithRequestedWholeFileLock(e) {
    return e.type === "exclusive" ? !!(this.wholeFileLock.type === "exclusive" && (this.wholeFileLock.fd !== e.fd || this.wholeFileLock.pid !== e.pid) || this.wholeFileLock.type === "shared" && Array.from(this.wholeFileLock.pidFds).some(
      ([n2, s]) => n2 !== e.pid || Array.from(s).some((i) => i !== e.fd)
    ) || this.rangeLocks.findOverlapping({
      start: 0n,
      end: MAX_ADDRESSABLE_FILE_OFFSET
    }).length > 0) : e.type === "shared" ? this.wholeFileLock.type === "exclusive" && (this.wholeFileLock.pid !== e.pid || this.wholeFileLock.fd !== e.fd) || this.rangeLocks.findOverlapping({
      start: 0n,
      end: MAX_ADDRESSABLE_FILE_OFFSET
    }).filter(
      (s) => s.type === "exclusive"
    ).length > 0 : false;
  }
};
var FileLockManagerComposite = class {
  constructor({
    nativeLockManager: e,
    wasmLockManager: r
  }) {
    this.nativeLockManager = e, this.wasmLockManager = r;
  }
  lockWholeFile(e, r) {
    if (r.type !== "unlock") {
      let n2, s;
      try {
        if (n2 = this.nativeLockManager.lockWholeFile(e, r), !n2)
          return false;
        s = this.wasmLockManager.lockWholeFile(e, r);
      } catch (i) {
        T.error("Unexpected error in lockWholeFile()", i);
      } finally {
        n2 && !s && this.nativeLockManager.lockWholeFile(e, {
          ...r,
          type: "unlock"
        });
      }
      return !!n2 && !!s;
    }
    try {
      this.wasmLockManager.lockWholeFile(e, r);
    } catch (n2) {
      T.error(
        "Unexpected error unlocking whole file with in-memory lock manager",
        n2
      );
    }
    try {
      this.nativeLockManager.lockWholeFile(e, r);
    } catch (n2) {
      T.error(
        "Unexpected error unlocking whole file with native lock manager",
        n2
      );
    }
    return true;
  }
  lockFileByteRange(e, r, n2) {
    if (r.type !== "unlocked") {
      let s, i;
      try {
        if (s = this.nativeLockManager.lockFileByteRange(
          e,
          r,
          n2
        ), !s)
          return false;
        i = this.wasmLockManager.lockFileByteRange(
          e,
          r,
          n2
        );
      } catch (o2) {
        T.error("Unexpected error in lockFileByteRange()", o2);
      } finally {
        s && !i && this.nativeLockManager.lockFileByteRange(
          e,
          {
            ...r,
            type: "unlocked"
          },
          false
        );
      }
      return !!s && !!i;
    }
    try {
      this.wasmLockManager.lockFileByteRange(
        e,
        r,
        n2
      );
    } catch (s) {
      T.error(
        "Unexpected error unlocking byte range with in-memory lock manager",
        s
      );
    }
    try {
      this.nativeLockManager.lockFileByteRange(
        e,
        r,
        n2
      );
    } catch (s) {
      T.error(
        "Unexpected error unlocking byte range with native lock manager",
        s
      );
    }
    return true;
  }
  findFirstConflictingByteRangeLock(e, r) {
    try {
      const n2 = this.nativeLockManager.findFirstConflictingByteRangeLock(
        e,
        r
      );
      return n2 || this.wasmLockManager.findFirstConflictingByteRangeLock(
        e,
        r
      );
    } catch (n2) {
      T.error(
        "Unexpected error in findFirstConflictingByteRangeLock()",
        n2
      );
      return;
    }
  }
  releaseLocksForProcess(e) {
    try {
      this.wasmLockManager.releaseLocksForProcess(e);
    } catch (r) {
      T.error(
        "Unexpected error in wasmLockManager.releaseLocksForProcess()",
        r
      );
    }
    try {
      this.nativeLockManager.releaseLocksForProcess(e);
    } catch (r) {
      T.error(
        "Unexpected error in nativeLockManager.releaseLocksForProcess()",
        r
      );
    }
  }
  releaseLocksOnFdClose(e, r, n2) {
    try {
      this.wasmLockManager.releaseLocksOnFdClose(e, r, n2);
    } catch (s) {
      T.error(
        "Unexpected error in wasmLockManager.releaseLocksOnFdClose()",
        s
      );
    }
    try {
      this.nativeLockManager.releaseLocksOnFdClose(e, r, n2);
    } catch (s) {
      T.error(
        "Unexpected error in nativeLockManager.releaseLocksOnFdClose()",
        s
      );
    }
  }
};
function createObjectPoolProxy(t) {
  if (t.length === 0)
    throw new Error("At least one instance is required");
  const e = [...t], r = [];
  function n2() {
    const o2 = e.shift();
    return o2 !== void 0 ? Promise.resolve(o2) : new Promise((a) => {
      r.push(a);
    });
  }
  function s(o2) {
    const a = r.shift();
    a ? a(o2) : e.push(o2);
  }
  function i(o2) {
    return n2().then((a) => {
      const c4 = (d3) => {
        const p2 = d3 == null ? void 0 : d3.finished;
        return p2 && typeof p2.then == "function" ? Promise.resolve(p2).then(
          () => s(a),
          () => s(a)
        ) : s(a), d3;
      };
      let l2;
      try {
        l2 = o2(a);
      } catch (d3) {
        throw s(a), d3;
      }
      return l2 != null && typeof l2.then == "function" ? l2.then(
        (d3) => c4(d3),
        (d3) => {
          throw s(a), d3;
        }
      ) : c4(l2);
    });
  }
  return new Proxy({}, {
    get(o2, a) {
      if (a in o2)
        return o2[a];
      if (a !== "then")
        return new Proxy(function() {
        }, {
          apply(c4, l2, d3) {
            return i((p2) => p2[a](...d3));
          },
          get(c4, l2) {
            if (l2 === "then")
              return (d3, p2) => i((h2) => h2[a]).then(
                d3,
                p2
              );
          }
        });
    }
  });
}
var maxValueForSigned32BitInteger = 2 ** 31 - 1;
var ProcessIdAllocator = class {
  constructor(e = 1, r = maxValueForSigned32BitInteger) {
    this.claimed = /* @__PURE__ */ new Set(), this.initialId = e, this.maxId = r, this.nextId = e;
  }
  claim() {
    const e = this.maxId - this.initialId + 1;
    for (let r = 0; r < e; r++)
      if (this.claimed.has(this.nextId))
        this.nextId++, this.nextId > this.maxId && (this.nextId = this.initialId);
      else
        return this.claimed.add(this.nextId), this.nextId;
    throw new Error(
      `Unable to find free process ID after ${e} tries.`
    );
  }
  release(e) {
    return this.claimed.has(e) ? (this.claimed.delete(e), true) : false;
  }
};

// Mobile/src/php-worker.mjs
import { getPHPLoaderModule } from "./php-loader.mjs";

// Mobile/src/storage.mjs
init_buffer_inject();
var DB = "declic-web-local-v1";
var opening;
function database() {
  return opening ??= new Promise((resolve, reject) => {
    const request2 = indexedDB.open(DB, 1);
    request2.onupgradeneeded = () => {
      request2.result.createObjectStore("projects");
      request2.result.createObjectStore("files");
    };
    request2.onsuccess = () => resolve(request2.result);
    request2.onerror = () => reject(Error("Le stockage local ne peut pas \xEAtre ouvert : " + request2.error?.message));
  });
}
async function get(store, key) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const req = db.transaction(store).objectStore(store).get(key);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function put(store, key, value) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, "readwrite");
    tx.objectStore(store).put(value, key);
    tx.oncomplete = () => resolve(value);
    tx.onerror = () => reject(Error("Le travail n\u2019a pas \xE9t\xE9 enregistr\xE9 : " + tx.error?.message));
    tx.onabort = () => reject(Error("Enregistrement interrompu. Exporte une copie de ton projet."));
  });
}

// Mobile/src/php-worker.mjs
var php;
var booting;
var templates;
var loaded = /* @__PURE__ */ new Set();
var handlers = /* @__PURE__ */ new Map();
var logs = /* @__PURE__ */ new Map();
var cookies = /* @__PURE__ */ new Map();
var encoder = new TextEncoder();
var decoder = new TextDecoder();
function relative(name) {
  if (typeof name !== "string" || name.length > 220 || name.includes("\\") || name.includes(":") || name.split("/").some((p2) => !p2 || p2 === "." || p2 === ".." || p2.startsWith("."))) throw Error("Utilise un chemin relatif, par exemple public/js/jeu.js.");
  return name;
}
function root(id) {
  if (typeof id !== "string" || !/^[a-f0-9-]{36}$/.test(id)) throw Error("Projet inconnu.");
  return "/projects/" + id;
}
var dirname = (name) => name.slice(0, name.lastIndexOf("/")) || "/";
async function boot() {
  return booting ??= (async () => {
    try {
      php = new PHP(await loadPHPRuntime(await getPHPLoaderModule()));
      php.mkdirTree("/projects");
      php.mkdirTree("/lab");
      return php;
    } catch (error) {
      php = null;
      booting = null;
      throw error;
    }
  })();
}
async function recover() {
  handlers.clear();
  lastKind = null;
  lastContext = null;
  if (!php) return;
  try {
    await php.hotSwapPHPRuntime(await loadPHPRuntime(await getPHPLoaderModule()));
  } catch {
    php = null;
    booting = null;
    loaded.clear();
  }
  await boot();
}
var recoveryMessage = "Le moteur PHP a \xE9t\xE9 r\xE9initialis\xE9. Tes fichiers enregistr\xE9s sont conserv\xE9s. R\xE9affiche la page pour reprendre ; ne renvoie pas un formulaire sans v\xE9rifier son r\xE9sultat.";
async function safeRun(options) {
  await switchTo("run");
  await boot();
  try {
    return { response: await php.run(options), failed: false };
  } catch (error) {
    await recover();
    if (!error?.response) throw Error(recoveryMessage, { cause: error });
    return { response: error.response, failed: true };
  }
}
var lastKind = null;
var lastContext = null;
async function switchTo(kind, context = kind) {
  if (php && lastKind && (lastKind !== kind || lastContext !== context)) await recover();
  lastKind = kind;
  lastContext = context;
}
var plain = (text) => String(text || "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\n{3,}/g, "\n\n").trim();
async function load(id) {
  await boot();
  const folder = root(id);
  if (!loaded.has(id)) {
    php.mkdirTree(folder);
    for (const [name, bytes] of await get("files", id) || []) {
      const file = folder + "/" + relative(name);
      if (bytes === null) php.mkdirTree(file);
      else {
        php.mkdirTree(dirname(file));
        php.writeFile(file, bytes);
      }
    }
    loaded.add(id);
  }
  return folder;
}
function filesAt(folder, prefix = "") {
  const result = [];
  if (!php.isDir(folder)) return result;
  for (const name of php.listFiles(folder)) {
    const full = folder + "/" + name, key = prefix + name;
    if (php.isSymlink(full)) continue;
    if (php.isDir(full)) {
      result.push([key, null]);
      result.push(...filesAt(full, key + "/"));
    } else result.push([key, new Uint8Array(php.readFileAsBuffer(full))]);
  }
  return result;
}
async function persist(id) {
  await put("files", id, filesAt(root(id)));
}
function tree(id) {
  return filesAt(root(id)).filter(([name]) => !name.startsWith("data/sessions/") && name !== "data/sessions" && !/\.bak$|\.lock$|^data\/partie-.*\.json$/.test(name)).map(([name, bytes]) => bytes === null ? { name, kind: "directory", bytes: 0, editable: false } : { name, bytes: bytes.length, editable: /\.(html?|css|js|json|php|sql|txt|md|svg)$/i.test(name) }).sort((a, b3) => a.name.localeCompare(b3.name));
}
function exists(path) {
  return php.isDir(path) || php.isFile(path);
}
function write(folder, name, value) {
  const file = folder + "/" + relative(name);
  php.mkdirTree(dirname(file));
  php.writeFile(file, value);
}
async function init(id, project) {
  const folder = await load(id);
  templates ??= await (await fetch(new URL("templates.json", self.location.href))).json();
  const rule = (choice) => Object.fromEntries(["ajout", "besoin"].filter((key) => typeof choice[key] === "string" && choice[key].trim()).map((key) => [key, choice[key].trim().slice(0, 120)]));
  const objets = [...new Set(project.scenes.flatMap((scene) => scene.choices.flatMap((choice) => Object.values(rule(choice)))))];
  const history = import_story_data.default.toHistory(project);
  for (const [name, code] of Object.entries(templates["exemple-simple"])) if (!exists(folder + "/" + name)) write(folder, name, name === "histoire.json" ? JSON.stringify(history, null, 2) : code);
  for (const [name, image] of Object.entries(import_story_data.default.assets(project))) if (!exists(folder + "/" + name)) write(folder, name, Uint8Array.from(atob(image.src.split(",")[1]), (c4) => c4.charCodeAt(0)));
  php.mkdirTree(folder + "/data/sessions");
  await persist(id);
  return tree(id);
}
async function ini(folder, { html: html2 = true } = {}) {
  await setPhpIniEntries(php, { display_errors: "1", html_errors: html2 ? "1" : "0", log_errors: "0", max_execution_time: "5", memory_limit: "96M", allow_url_fopen: "0", allow_url_include: "0", open_basedir: folder + ":/tmp:/internal", "session.save_path": folder + "/data/sessions" });
}
function phpText(code) {
  return /<\?(?:php\b|=)/i.test(code) || /^\s*</.test(code) ? code : "<?php\n" + code;
}
async function runLab(code) {
  await switchTo("run");
  await boot();
  if (typeof code !== "string" || code.length > 1e5) throw Error("Code limit\xE9 \xE0 100 000 caract\xE8res.");
  if (php.isDir("/lab")) php.rmdir("/lab", { recursive: true });
  php.mkdirTree("/lab/data/sessions");
  await ini("/lab", { html: false });
  php.chdir("/lab");
  const { response, failed } = await safeRun({ code: phpText(code) });
  const output = (failed ? plain(response.text) : response.text) + (response.errors ? "\n" + response.errors : "");
  return { output: output.replace(/\/internal\/eval\.php/g, "ton code"), error: failed || response.exitCode ? "PHP signale une erreur. Observe le message et sa ligne." : null };
}
function splitSQL(code) {
  const out = [];
  let text = "", quote = null, line = false, block = false;
  for (let i = 0; i < code.length; i++) {
    const c4 = code[i], n2 = code[i + 1];
    if (line) {
      if (c4 === "\n") line = false;
      continue;
    }
    if (block) {
      if (c4 === "*" && n2 === "/") {
        block = false;
        i++;
      }
      continue;
    }
    if (!quote && c4 === "-" && n2 === "-") {
      line = true;
      i++;
      continue;
    }
    if (!quote && c4 === "/" && n2 === "*") {
      block = true;
      i++;
      continue;
    }
    if (quote) {
      text += c4;
      if (c4 === quote) {
        if (n2 === quote) {
          text += n2;
          i++;
        } else quote = null;
      }
      continue;
    }
    if (c4 === "'" || c4 === '"' || c4 === "`") {
      quote = c4;
      text += c4;
    } else if (c4 === ";") {
      if (text.trim()) out.push(text);
      text = "";
    } else text += c4;
  }
  if (text.trim()) out.push(text);
  return out;
}
function base64(value) {
  return btoa(String.fromCharCode(...encoder.encode(value)));
}
async function sql(code, id, database2) {
  await switchTo("run");
  await boot();
  if (typeof code !== "string" || code.length > 1e5) throw Error("Requ\xEAte trop volumineuse.");
  if (/\b(attach|detach|load_extension|pragma|vacuum)\b/i.test(code)) throw Error("Le laboratoire accepte les requ\xEAtes de donn\xE9es, sans fichier externe.");
  let filename = ":memory:", folder = "/lab";
  if (id) {
    folder = await load(id);
    if (!/^[a-zA-Z0-9_-]{1,50}\.sqlite$/.test(database2)) throw Error("Nom de base attendu : exemple.sqlite");
    php.mkdirTree(folder + "/data/sessions");
    filename = folder + "/data/" + database2;
  } else php.mkdirTree("/lab/data/sessions");
  await ini(folder, { html: false });
  const script = `<?php $db=new PDO(${JSON.stringify("sqlite:" + filename)});$db->setAttribute(PDO::ATTR_ERRMODE,PDO::ERRMODE_EXCEPTION);$parts=json_decode(base64_decode('${base64(JSON.stringify(splitSQL(code)))}'),true);$output=[];foreach($parts as $sql){$statement=$db->query($sql);if($statement->columnCount()){$rows=$statement->fetchAll(PDO::FETCH_ASSOC);$output[]=['sql'=>$sql,'rows'=>array_slice($rows,0,300),'truncated'=>count($rows)>300];}else{$output[]=['sql'=>$sql,'changes'=>$statement->rowCount()];}}echo json_encode($output);$db=null;`;
  const { response, failed } = await safeRun({ code: script });
  if (failed || response.exitCode) {
    const text = plain(response.text) || response.errors, match = /PDOException: (.*?)(?: in \/|\n|$)/s.exec(text);
    throw Error("SQL : " + (match ? match[1] : text.slice(0, 400)));
  }
  if (id) await persist(id);
  try {
    return JSON.parse(response.text);
  } catch {
    throw Error("La requ\xEAte SQL n\u2019a pas produit un r\xE9sultat lisible : " + response.text);
  }
}
async function request(info) {
  const key = info.id + ":" + info.root + ":" + info.baseUrl;
  await switchTo("request", key);
  const folder = await load(info.id), documentRoot = info.root === "." ? folder : folder + "/" + relative(info.root);
  if (!php.isDir(documentRoot)) throw Error("Ce dossier racine n\u2019existe pas encore. Cr\xE9e les fichiers du projet.");
  php.mkdirTree(folder + "/data/sessions");
  await ini(folder);
  let handler2 = handlers.get(key);
  if (!handler2) {
    if (!cookies.has(info.id)) cookies.set(info.id, new Map(await get("files", "cookies:" + info.id) || []));
    const jar2 = cookies.get(info.id), cookieStore = {
      rememberCookiesFromResponseHeaders(headers2) {
        for (const [name, values] of Object.entries(headers2)) if (name.toLowerCase() === "set-cookie") for (const value of values) {
          const pair = value.split(";")[0], equal = pair.indexOf("=");
          if (equal > 0) jar2.set(pair.slice(0, equal), pair.slice(equal + 1));
        }
      },
      getCookieRequestHeader() {
        return [...jar2].map(([name, value]) => name + "=" + value).join("; ");
      }
    };
    handler2 = new PHPRequestHandler({ php, documentRoot, absoluteUrl: info.baseUrl, cookieStore });
    handlers.set(key, handler2);
  }
  php.requestHandler = handler2;
  php.chdir(documentRoot);
  let response;
  try {
    response = await handler2.request({ url: info.baseUrl.replace(/\/$/, "") + info.path, method: info.method, headers: info.headers, body: info.body });
  } catch (error) {
    if (!error?.response) {
      try {
        await persist(info.id);
        await put("files", "cookies:" + info.id, [...cookies.get(info.id)]);
      } catch {
      }
      logs.set(info.id, ((logs.get(info.id) || "") + "\n" + info.method + " " + info.path + " \u2192 moteur r\xE9initialis\xE9 (" + error.message + ")").slice(-5e4));
      await recover();
      throw Error(recoveryMessage, { cause: error });
    }
    response = error.response;
  }
  const headers = [];
  for (const [name, values] of Object.entries(response.headers)) for (const value of values) if (name.toLowerCase() !== "set-cookie") headers.push([name, name.toLowerCase() === "location" ? projectRedirect(value, info) : value]);
  logs.set(info.id, ((logs.get(info.id) || "") + "\n" + info.method + " " + info.path + " \u2192 " + response.httpStatusCode + (response.errors ? "\n" + response.errors : "")).slice(-5e4));
  await persist(info.id);
  await put("files", "cookies:" + info.id, [...cookies.get(info.id)]);
  if (response.httpStatusCode >= 500 || response.exitCode) await recover();
  return { status: response.httpStatusCode, headers, bytes: response.bytes };
}
async function execute(method, args) {
  if (method === "probe") {
    await switchTo("run");
    await boot();
    php.mkdirTree("/lab/data/sessions");
    await ini("/lab");
    const { response } = await safeRun({ code: `<?php $p=new PDO("sqlite::memory:");$p->exec("CREATE TABLE test(nom TEXT)");$p->exec("INSERT INTO test VALUES ('Mira')");file_put_contents("/lab/preuve.json",json_encode(["ok"=>true]));echo json_encode(["version"=>PHP_VERSION,"sqlite"=>$p->query("SELECT nom FROM test")->fetchColumn(),"json"=>json_decode(file_get_contents("/lab/preuve.json"),true)]);` });
    if (response.exitCode) throw Error(response.errors || response.text);
    return JSON.parse(response.text);
  }
  if (method === "boot") {
    await boot();
    return true;
  }
  if (method === "php") return runLab(args[0]);
  if (method === "sql") return sql(args[0]);
  if (method === "ideSQL") return sql(args[2], args[0], args[1]);
  if (method === "request") return request(args[0]);
  const [id, name, value] = args, folder = await load(id);
  switch (method) {
    case "ideInit":
      return init(id, name);
    case "ideInitCRUD":
      templates ??= await (await fetch(new URL("templates.json", self.location.href))).json();
      if (exists(folder + "/atelier-crud")) throw Error("Le dossier atelier-crud existe d\xE9j\xE0. Il a \xE9t\xE9 conserv\xE9.");
      for (const [n2, text] of Object.entries(templates["exemple-crud"])) write(folder, "atelier-crud/" + n2, text);
      await persist(id);
      return tree(id);
    case "ideList":
      return tree(id);
    case "ideRead": {
      const file = folder + "/" + relative(name);
      if (!php.isFile(file)) throw Error("Fichier introuvable.");
      const bytes = php.readFileAsBuffer(file);
      if (bytes.length > 1e6) throw Error("Fichier texte limit\xE9 \xE0 1 Mo.");
      return decoder.decode(bytes);
    }
    case "ideImage": {
      const target = import_story_data.default.assetName(name, value);
      if (!exists(folder + "/" + target)) write(folder, target, Uint8Array.from(atob(value.src.split(",")[1]), (c4) => c4.charCodeAt(0)));
      await persist(id);
      return target;
    }
    case "ideWrite":
      if (typeof value !== "string" || encoder.encode(value).length > 1e6 || !/\.(html?|css|js|json|php|sql|txt|md|svg)$/i.test(name)) throw Error("Type ou taille de fichier non accept\xE9.");
      write(folder, name, value);
      await persist(id);
      return true;
    case "ideCreate":
      if (exists(folder + "/" + relative(name))) throw Error("Ce fichier existe d\xE9j\xE0.");
      write(folder, name, "");
      await persist(id);
      return tree(id);
    case "ideMkdir":
      if (exists(folder + "/" + relative(name))) throw Error("Ce dossier existe d\xE9j\xE0.");
      php.mkdirTree(folder + "/" + name);
      await persist(id);
      return tree(id);
    case "ideRename": {
      const from = folder + "/" + relative(name), to = folder + "/" + relative(value);
      if (exists(to)) throw Error("La destination existe d\xE9j\xE0.");
      if (to.startsWith(from + "/")) throw Error("Impossible de d\xE9placer le dossier dans lui-m\xEAme.");
      php.mkdirTree(dirname(to));
      php.mv(from, to);
      await persist(id);
      return tree(id);
    }
    case "ideRemove": {
      const prefix = relative(name), all = filesAt(folder), removed = all.filter(([n2]) => n2 === prefix || n2.startsWith(prefix + "/"));
      if (!removed.length) throw Error("\xC9l\xE9ment introuvable.");
      await put("files", "trash:" + id, { name: prefix, files: removed });
      const file = folder + "/" + prefix;
      php.isDir(file) ? php.rmdir(file, { recursive: true }) : php.unlink(file);
      await persist(id);
      return tree(id);
    }
    case "ideRestore": {
      const trash = await get("files", "trash:" + id);
      if (!trash) throw Error("La corbeille est vide.");
      if (exists(folder + "/" + trash.name)) throw Error("Un \xE9l\xE9ment existe d\xE9j\xE0 \xE0 cet emplacement.");
      for (const [n2, bytes] of trash.files) bytes === null ? php.mkdirTree(folder + "/" + n2) : write(folder, n2, bytes);
      await persist(id);
      await put("files", "trash:" + id, null);
      return tree(id);
    }
    case "restoreFiles":
      for (const [n2, bytes] of name) bytes === null ? php.mkdirTree(folder + "/" + relative(n2)) : write(folder, n2, bytes);
      await persist(id);
      return tree(id);
    case "allFiles":
      return filesAt(folder).filter(([n2]) => !n2.startsWith("data/sessions/"));
    case "ideLogs":
      return logs.get(id) || "Aucune requ\xEAte ex\xE9cut\xE9e pour ce projet.";
    default:
      throw Error("Fonction locale inconnue : " + method);
  }
}
var queue = Promise.resolve();
self.onmessage = (event) => {
  const { id, method, args } = event.data;
  queue = queue.catch(() => {
  }).then(async () => {
    try {
      self.postMessage({ id, ok: true, value: await execute(method, args) });
    } catch (error) {
      self.postMessage({ id, ok: false, error: error.message });
    }
  });
};
export {
  relative,
  splitSQL
};
/*! Bundled license information:

ieee754/index.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)

buffer/index.js:
  (*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <https://feross.org>
   * @license  MIT
   *)

@php-wasm/universal/index.js:
  (**
   * Original, unmodified Comlink library from Google:
   *
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: Apache-2.0
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: Apache-2.0
   *)
*/
