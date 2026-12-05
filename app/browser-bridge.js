(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err2) => function __init() {
    if (err2) throw err2[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err2 = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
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
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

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
      for (i2 = 0, len = code.length; i2 < len; ++i2) {
        lookup[i2] = code[i2];
        revLookup[code.charCodeAt(i2)] = i2;
      }
      var i2;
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
        var i3;
        for (i3 = 0; i3 < len2; i3 += 4) {
          tmp = revLookup[b64.charCodeAt(i3)] << 18 | revLookup[b64.charCodeAt(i3 + 1)] << 12 | revLookup[b64.charCodeAt(i3 + 2)] << 6 | revLookup[b64.charCodeAt(i3 + 3)];
          arr[curByte++] = tmp >> 16 & 255;
          arr[curByte++] = tmp >> 8 & 255;
          arr[curByte++] = tmp & 255;
        }
        if (placeHoldersLen === 2) {
          tmp = revLookup[b64.charCodeAt(i3)] << 2 | revLookup[b64.charCodeAt(i3 + 1)] >> 4;
          arr[curByte++] = tmp & 255;
        }
        if (placeHoldersLen === 1) {
          tmp = revLookup[b64.charCodeAt(i3)] << 10 | revLookup[b64.charCodeAt(i3 + 1)] << 4 | revLookup[b64.charCodeAt(i3 + 2)] >> 2;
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
        for (var i3 = start; i3 < end; i3 += 3) {
          tmp = (uint8[i3] << 16 & 16711680) + (uint8[i3 + 1] << 8 & 65280) + (uint8[i3 + 2] & 255);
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
        for (var i3 = 0, len22 = len2 - extraBytes; i3 < len22; i3 += maxChunkLength) {
          parts.push(encodeChunk(uint8, i3, i3 + maxChunkLength > len22 ? len22 : i3 + maxChunkLength));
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
        var e, m;
        var eLen = nBytes * 8 - mLen - 1;
        var eMax = (1 << eLen) - 1;
        var eBias = eMax >> 1;
        var nBits = -7;
        var i2 = isLE ? nBytes - 1 : 0;
        var d = isLE ? -1 : 1;
        var s = buffer[offset + i2];
        i2 += d;
        e = s & (1 << -nBits) - 1;
        s >>= -nBits;
        nBits += eLen;
        for (; nBits > 0; e = e * 256 + buffer[offset + i2], i2 += d, nBits -= 8) {
        }
        m = e & (1 << -nBits) - 1;
        e >>= -nBits;
        nBits += mLen;
        for (; nBits > 0; m = m * 256 + buffer[offset + i2], i2 += d, nBits -= 8) {
        }
        if (e === 0) {
          e = 1 - eBias;
        } else if (e === eMax) {
          return m ? NaN : (s ? -1 : 1) * Infinity;
        } else {
          m = m + Math.pow(2, mLen);
          e = e - eBias;
        }
        return (s ? -1 : 1) * m * Math.pow(2, e - mLen);
      };
      exports.write = function(buffer, value, offset, isLE, mLen, nBytes) {
        var e, m, c;
        var eLen = nBytes * 8 - mLen - 1;
        var eMax = (1 << eLen) - 1;
        var eBias = eMax >> 1;
        var rt = mLen === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
        var i2 = isLE ? 0 : nBytes - 1;
        var d = isLE ? 1 : -1;
        var s = value < 0 || value === 0 && 1 / value < 0 ? 1 : 0;
        value = Math.abs(value);
        if (isNaN(value) || value === Infinity) {
          m = isNaN(value) ? 1 : 0;
          e = eMax;
        } else {
          e = Math.floor(Math.log(value) / Math.LN2);
          if (value * (c = Math.pow(2, -e)) < 1) {
            e--;
            c *= 2;
          }
          if (e + eBias >= 1) {
            value += rt / c;
          } else {
            value += rt * Math.pow(2, 1 - eBias);
          }
          if (value * c >= 2) {
            e++;
            c /= 2;
          }
          if (e + eBias >= eMax) {
            m = 0;
            e = eMax;
          } else if (e + eBias >= 1) {
            m = (value * c - 1) * Math.pow(2, mLen);
            e = e + eBias;
          } else {
            m = value * Math.pow(2, eBias - 1) * Math.pow(2, mLen);
            e = 0;
          }
        }
        for (; mLen >= 8; buffer[offset + i2] = m & 255, i2 += d, m /= 256, mLen -= 8) {
        }
        e = e << mLen | m;
        eLen += mLen;
        for (; eLen > 0; buffer[offset + i2] = e & 255, i2 += d, e /= 256, eLen -= 8) {
        }
        buffer[offset + i2 - d] |= s * 128;
      };
    }
  });

  // Mobile/node_modules/buffer/index.js
  var require_buffer = __commonJS({
    "Mobile/node_modules/buffer/index.js"(exports) {
      "use strict";
      init_buffer_inject();
      var base64 = require_base64_js();
      var ieee754 = require_ieee754();
      var customInspectSymbol = typeof Symbol === "function" && typeof Symbol["for"] === "function" ? Symbol["for"]("nodejs.util.inspect.custom") : null;
      exports.Buffer = Buffer6;
      exports.SlowBuffer = SlowBuffer;
      exports.INSPECT_MAX_BYTES = 50;
      var K_MAX_LENGTH = 2147483647;
      exports.kMaxLength = K_MAX_LENGTH;
      Buffer6.TYPED_ARRAY_SUPPORT = typedArraySupport();
      if (!Buffer6.TYPED_ARRAY_SUPPORT && typeof console !== "undefined" && typeof console.error === "function") {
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
      Object.defineProperty(Buffer6.prototype, "parent", {
        enumerable: true,
        get: function() {
          if (!Buffer6.isBuffer(this)) return void 0;
          return this.buffer;
        }
      });
      Object.defineProperty(Buffer6.prototype, "offset", {
        enumerable: true,
        get: function() {
          if (!Buffer6.isBuffer(this)) return void 0;
          return this.byteOffset;
        }
      });
      function createBuffer(length) {
        if (length > K_MAX_LENGTH) {
          throw new RangeError('The value "' + length + '" is invalid for option "size"');
        }
        const buf = new Uint8Array(length);
        Object.setPrototypeOf(buf, Buffer6.prototype);
        return buf;
      }
      function Buffer6(arg, encodingOrOffset, length) {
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
      Buffer6.poolSize = 8192;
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
          return Buffer6.from(valueOf, encodingOrOffset, length);
        }
        const b = fromObject(value);
        if (b) return b;
        if (typeof Symbol !== "undefined" && Symbol.toPrimitive != null && typeof value[Symbol.toPrimitive] === "function") {
          return Buffer6.from(value[Symbol.toPrimitive]("string"), encodingOrOffset, length);
        }
        throw new TypeError(
          "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
        );
      }
      Buffer6.from = function(value, encodingOrOffset, length) {
        return from(value, encodingOrOffset, length);
      };
      Object.setPrototypeOf(Buffer6.prototype, Uint8Array.prototype);
      Object.setPrototypeOf(Buffer6, Uint8Array);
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
      Buffer6.alloc = function(size, fill, encoding) {
        return alloc(size, fill, encoding);
      };
      function allocUnsafe(size) {
        assertSize(size);
        return createBuffer(size < 0 ? 0 : checked(size) | 0);
      }
      Buffer6.allocUnsafe = function(size) {
        return allocUnsafe(size);
      };
      Buffer6.allocUnsafeSlow = function(size) {
        return allocUnsafe(size);
      };
      function fromString(string, encoding) {
        if (typeof encoding !== "string" || encoding === "") {
          encoding = "utf8";
        }
        if (!Buffer6.isEncoding(encoding)) {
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
        for (let i2 = 0; i2 < length; i2 += 1) {
          buf[i2] = array[i2] & 255;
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
        Object.setPrototypeOf(buf, Buffer6.prototype);
        return buf;
      }
      function fromObject(obj) {
        if (Buffer6.isBuffer(obj)) {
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
        return Buffer6.alloc(+length);
      }
      Buffer6.isBuffer = function isBuffer(b) {
        return b != null && b._isBuffer === true && b !== Buffer6.prototype;
      };
      Buffer6.compare = function compare(a, b) {
        if (isInstance(a, Uint8Array)) a = Buffer6.from(a, a.offset, a.byteLength);
        if (isInstance(b, Uint8Array)) b = Buffer6.from(b, b.offset, b.byteLength);
        if (!Buffer6.isBuffer(a) || !Buffer6.isBuffer(b)) {
          throw new TypeError(
            'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
          );
        }
        if (a === b) return 0;
        let x2 = a.length;
        let y = b.length;
        for (let i2 = 0, len = Math.min(x2, y); i2 < len; ++i2) {
          if (a[i2] !== b[i2]) {
            x2 = a[i2];
            y = b[i2];
            break;
          }
        }
        if (x2 < y) return -1;
        if (y < x2) return 1;
        return 0;
      };
      Buffer6.isEncoding = function isEncoding(encoding) {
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
      Buffer6.concat = function concat(list, length) {
        if (!Array.isArray(list)) {
          throw new TypeError('"list" argument must be an Array of Buffers');
        }
        if (list.length === 0) {
          return Buffer6.alloc(0);
        }
        let i2;
        if (length === void 0) {
          length = 0;
          for (i2 = 0; i2 < list.length; ++i2) {
            length += list[i2].length;
          }
        }
        const buffer = Buffer6.allocUnsafe(length);
        let pos = 0;
        for (i2 = 0; i2 < list.length; ++i2) {
          let buf = list[i2];
          if (isInstance(buf, Uint8Array)) {
            if (pos + buf.length > buffer.length) {
              if (!Buffer6.isBuffer(buf)) buf = Buffer6.from(buf);
              buf.copy(buffer, pos);
            } else {
              Uint8Array.prototype.set.call(
                buffer,
                buf,
                pos
              );
            }
          } else if (!Buffer6.isBuffer(buf)) {
            throw new TypeError('"list" argument must be an Array of Buffers');
          } else {
            buf.copy(buffer, pos);
          }
          pos += buf.length;
        }
        return buffer;
      };
      function byteLength(string, encoding) {
        if (Buffer6.isBuffer(string)) {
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
              return utf8ToBytes2(string).length;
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
                return mustMatch ? -1 : utf8ToBytes2(string).length;
              }
              encoding = ("" + encoding).toLowerCase();
              loweredCase = true;
          }
        }
      }
      Buffer6.byteLength = byteLength;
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
      Buffer6.prototype._isBuffer = true;
      function swap(b, n, m) {
        const i2 = b[n];
        b[n] = b[m];
        b[m] = i2;
      }
      Buffer6.prototype.swap16 = function swap16() {
        const len = this.length;
        if (len % 2 !== 0) {
          throw new RangeError("Buffer size must be a multiple of 16-bits");
        }
        for (let i2 = 0; i2 < len; i2 += 2) {
          swap(this, i2, i2 + 1);
        }
        return this;
      };
      Buffer6.prototype.swap32 = function swap32() {
        const len = this.length;
        if (len % 4 !== 0) {
          throw new RangeError("Buffer size must be a multiple of 32-bits");
        }
        for (let i2 = 0; i2 < len; i2 += 4) {
          swap(this, i2, i2 + 3);
          swap(this, i2 + 1, i2 + 2);
        }
        return this;
      };
      Buffer6.prototype.swap64 = function swap64() {
        const len = this.length;
        if (len % 8 !== 0) {
          throw new RangeError("Buffer size must be a multiple of 64-bits");
        }
        for (let i2 = 0; i2 < len; i2 += 8) {
          swap(this, i2, i2 + 7);
          swap(this, i2 + 1, i2 + 6);
          swap(this, i2 + 2, i2 + 5);
          swap(this, i2 + 3, i2 + 4);
        }
        return this;
      };
      Buffer6.prototype.toString = function toString() {
        const length = this.length;
        if (length === 0) return "";
        if (arguments.length === 0) return utf8Slice(this, 0, length);
        return slowToString.apply(this, arguments);
      };
      Buffer6.prototype.toLocaleString = Buffer6.prototype.toString;
      Buffer6.prototype.equals = function equals(b) {
        if (!Buffer6.isBuffer(b)) throw new TypeError("Argument must be a Buffer");
        if (this === b) return true;
        return Buffer6.compare(this, b) === 0;
      };
      Buffer6.prototype.inspect = function inspect() {
        let str = "";
        const max2 = exports.INSPECT_MAX_BYTES;
        str = this.toString("hex", 0, max2).replace(/(.{2})/g, "$1 ").trim();
        if (this.length > max2) str += " ... ";
        return "<Buffer " + str + ">";
      };
      if (customInspectSymbol) {
        Buffer6.prototype[customInspectSymbol] = Buffer6.prototype.inspect;
      }
      Buffer6.prototype.compare = function compare(target, start, end, thisStart, thisEnd) {
        if (isInstance(target, Uint8Array)) {
          target = Buffer6.from(target, target.offset, target.byteLength);
        }
        if (!Buffer6.isBuffer(target)) {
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
        let x2 = thisEnd - thisStart;
        let y = end - start;
        const len = Math.min(x2, y);
        const thisCopy = this.slice(thisStart, thisEnd);
        const targetCopy = target.slice(start, end);
        for (let i2 = 0; i2 < len; ++i2) {
          if (thisCopy[i2] !== targetCopy[i2]) {
            x2 = thisCopy[i2];
            y = targetCopy[i2];
            break;
          }
        }
        if (x2 < y) return -1;
        if (y < x2) return 1;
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
          val = Buffer6.from(val, encoding);
        }
        if (Buffer6.isBuffer(val)) {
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
        function read(buf, i3) {
          if (indexSize === 1) {
            return buf[i3];
          } else {
            return buf.readUInt16BE(i3 * indexSize);
          }
        }
        let i2;
        if (dir) {
          let foundIndex = -1;
          for (i2 = byteOffset; i2 < arrLength; i2++) {
            if (read(arr, i2) === read(val, foundIndex === -1 ? 0 : i2 - foundIndex)) {
              if (foundIndex === -1) foundIndex = i2;
              if (i2 - foundIndex + 1 === valLength) return foundIndex * indexSize;
            } else {
              if (foundIndex !== -1) i2 -= i2 - foundIndex;
              foundIndex = -1;
            }
          }
        } else {
          if (byteOffset + valLength > arrLength) byteOffset = arrLength - valLength;
          for (i2 = byteOffset; i2 >= 0; i2--) {
            let found = true;
            for (let j = 0; j < valLength; j++) {
              if (read(arr, i2 + j) !== read(val, j)) {
                found = false;
                break;
              }
            }
            if (found) return i2;
          }
        }
        return -1;
      }
      Buffer6.prototype.includes = function includes(val, byteOffset, encoding) {
        return this.indexOf(val, byteOffset, encoding) !== -1;
      };
      Buffer6.prototype.indexOf = function indexOf(val, byteOffset, encoding) {
        return bidirectionalIndexOf(this, val, byteOffset, encoding, true);
      };
      Buffer6.prototype.lastIndexOf = function lastIndexOf(val, byteOffset, encoding) {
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
        let i2;
        for (i2 = 0; i2 < length; ++i2) {
          const parsed = parseInt(string.substr(i2 * 2, 2), 16);
          if (numberIsNaN(parsed)) return i2;
          buf[offset + i2] = parsed;
        }
        return i2;
      }
      function utf8Write(buf, string, offset, length) {
        return blitBuffer(utf8ToBytes2(string, buf.length - offset), buf, offset, length);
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
      Buffer6.prototype.write = function write(string, offset, length, encoding) {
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
      Buffer6.prototype.toJSON = function toJSON() {
        return {
          type: "Buffer",
          data: Array.prototype.slice.call(this._arr || this, 0)
        };
      };
      function base64Slice(buf, start, end) {
        if (start === 0 && end === buf.length) {
          return base64.fromByteArray(buf);
        } else {
          return base64.fromByteArray(buf.slice(start, end));
        }
      }
      function utf8Slice(buf, start, end) {
        end = Math.min(buf.length, end);
        const res = [];
        let i2 = start;
        while (i2 < end) {
          const firstByte = buf[i2];
          let codePoint = null;
          let bytesPerSequence = firstByte > 239 ? 4 : firstByte > 223 ? 3 : firstByte > 191 ? 2 : 1;
          if (i2 + bytesPerSequence <= end) {
            let secondByte, thirdByte, fourthByte, tempCodePoint;
            switch (bytesPerSequence) {
              case 1:
                if (firstByte < 128) {
                  codePoint = firstByte;
                }
                break;
              case 2:
                secondByte = buf[i2 + 1];
                if ((secondByte & 192) === 128) {
                  tempCodePoint = (firstByte & 31) << 6 | secondByte & 63;
                  if (tempCodePoint > 127) {
                    codePoint = tempCodePoint;
                  }
                }
                break;
              case 3:
                secondByte = buf[i2 + 1];
                thirdByte = buf[i2 + 2];
                if ((secondByte & 192) === 128 && (thirdByte & 192) === 128) {
                  tempCodePoint = (firstByte & 15) << 12 | (secondByte & 63) << 6 | thirdByte & 63;
                  if (tempCodePoint > 2047 && (tempCodePoint < 55296 || tempCodePoint > 57343)) {
                    codePoint = tempCodePoint;
                  }
                }
                break;
              case 4:
                secondByte = buf[i2 + 1];
                thirdByte = buf[i2 + 2];
                fourthByte = buf[i2 + 3];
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
          i2 += bytesPerSequence;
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
        let i2 = 0;
        while (i2 < len) {
          res += String.fromCharCode.apply(
            String,
            codePoints.slice(i2, i2 += MAX_ARGUMENTS_LENGTH)
          );
        }
        return res;
      }
      function asciiSlice(buf, start, end) {
        let ret = "";
        end = Math.min(buf.length, end);
        for (let i2 = start; i2 < end; ++i2) {
          ret += String.fromCharCode(buf[i2] & 127);
        }
        return ret;
      }
      function latin1Slice(buf, start, end) {
        let ret = "";
        end = Math.min(buf.length, end);
        for (let i2 = start; i2 < end; ++i2) {
          ret += String.fromCharCode(buf[i2]);
        }
        return ret;
      }
      function hexSlice(buf, start, end) {
        const len = buf.length;
        if (!start || start < 0) start = 0;
        if (!end || end < 0 || end > len) end = len;
        let out = "";
        for (let i2 = start; i2 < end; ++i2) {
          out += hexSliceLookupTable[buf[i2]];
        }
        return out;
      }
      function utf16leSlice(buf, start, end) {
        const bytes = buf.slice(start, end);
        let res = "";
        for (let i2 = 0; i2 < bytes.length - 1; i2 += 2) {
          res += String.fromCharCode(bytes[i2] + bytes[i2 + 1] * 256);
        }
        return res;
      }
      Buffer6.prototype.slice = function slice(start, end) {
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
        Object.setPrototypeOf(newBuf, Buffer6.prototype);
        return newBuf;
      };
      function checkOffset(offset, ext, length) {
        if (offset % 1 !== 0 || offset < 0) throw new RangeError("offset is not uint");
        if (offset + ext > length) throw new RangeError("Trying to access beyond buffer length");
      }
      Buffer6.prototype.readUintLE = Buffer6.prototype.readUIntLE = function readUIntLE(offset, byteLength2, noAssert) {
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) checkOffset(offset, byteLength2, this.length);
        let val = this[offset];
        let mul = 1;
        let i2 = 0;
        while (++i2 < byteLength2 && (mul *= 256)) {
          val += this[offset + i2] * mul;
        }
        return val;
      };
      Buffer6.prototype.readUintBE = Buffer6.prototype.readUIntBE = function readUIntBE(offset, byteLength2, noAssert) {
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
      Buffer6.prototype.readUint8 = Buffer6.prototype.readUInt8 = function readUInt8(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 1, this.length);
        return this[offset];
      };
      Buffer6.prototype.readUint16LE = Buffer6.prototype.readUInt16LE = function readUInt16LE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 2, this.length);
        return this[offset] | this[offset + 1] << 8;
      };
      Buffer6.prototype.readUint16BE = Buffer6.prototype.readUInt16BE = function readUInt16BE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 2, this.length);
        return this[offset] << 8 | this[offset + 1];
      };
      Buffer6.prototype.readUint32LE = Buffer6.prototype.readUInt32LE = function readUInt32LE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return (this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16) + this[offset + 3] * 16777216;
      };
      Buffer6.prototype.readUint32BE = Buffer6.prototype.readUInt32BE = function readUInt32BE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return this[offset] * 16777216 + (this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3]);
      };
      Buffer6.prototype.readBigUInt64LE = defineBigIntMethod(function readBigUInt64LE(offset) {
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
      Buffer6.prototype.readBigUInt64BE = defineBigIntMethod(function readBigUInt64BE(offset) {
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
      Buffer6.prototype.readIntLE = function readIntLE(offset, byteLength2, noAssert) {
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) checkOffset(offset, byteLength2, this.length);
        let val = this[offset];
        let mul = 1;
        let i2 = 0;
        while (++i2 < byteLength2 && (mul *= 256)) {
          val += this[offset + i2] * mul;
        }
        mul *= 128;
        if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
        return val;
      };
      Buffer6.prototype.readIntBE = function readIntBE(offset, byteLength2, noAssert) {
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) checkOffset(offset, byteLength2, this.length);
        let i2 = byteLength2;
        let mul = 1;
        let val = this[offset + --i2];
        while (i2 > 0 && (mul *= 256)) {
          val += this[offset + --i2] * mul;
        }
        mul *= 128;
        if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
        return val;
      };
      Buffer6.prototype.readInt8 = function readInt8(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 1, this.length);
        if (!(this[offset] & 128)) return this[offset];
        return (255 - this[offset] + 1) * -1;
      };
      Buffer6.prototype.readInt16LE = function readInt16LE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 2, this.length);
        const val = this[offset] | this[offset + 1] << 8;
        return val & 32768 ? val | 4294901760 : val;
      };
      Buffer6.prototype.readInt16BE = function readInt16BE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 2, this.length);
        const val = this[offset + 1] | this[offset] << 8;
        return val & 32768 ? val | 4294901760 : val;
      };
      Buffer6.prototype.readInt32LE = function readInt32LE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16 | this[offset + 3] << 24;
      };
      Buffer6.prototype.readInt32BE = function readInt32BE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return this[offset] << 24 | this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3];
      };
      Buffer6.prototype.readBigInt64LE = defineBigIntMethod(function readBigInt64LE(offset) {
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
      Buffer6.prototype.readBigInt64BE = defineBigIntMethod(function readBigInt64BE(offset) {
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
      Buffer6.prototype.readFloatLE = function readFloatLE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return ieee754.read(this, offset, true, 23, 4);
      };
      Buffer6.prototype.readFloatBE = function readFloatBE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return ieee754.read(this, offset, false, 23, 4);
      };
      Buffer6.prototype.readDoubleLE = function readDoubleLE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 8, this.length);
        return ieee754.read(this, offset, true, 52, 8);
      };
      Buffer6.prototype.readDoubleBE = function readDoubleBE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 8, this.length);
        return ieee754.read(this, offset, false, 52, 8);
      };
      function checkInt(buf, value, offset, ext, max2, min) {
        if (!Buffer6.isBuffer(buf)) throw new TypeError('"buffer" argument must be a Buffer instance');
        if (value > max2 || value < min) throw new RangeError('"value" argument is out of bounds');
        if (offset + ext > buf.length) throw new RangeError("Index out of range");
      }
      Buffer6.prototype.writeUintLE = Buffer6.prototype.writeUIntLE = function writeUIntLE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) {
          const maxBytes = Math.pow(2, 8 * byteLength2) - 1;
          checkInt(this, value, offset, byteLength2, maxBytes, 0);
        }
        let mul = 1;
        let i2 = 0;
        this[offset] = value & 255;
        while (++i2 < byteLength2 && (mul *= 256)) {
          this[offset + i2] = value / mul & 255;
        }
        return offset + byteLength2;
      };
      Buffer6.prototype.writeUintBE = Buffer6.prototype.writeUIntBE = function writeUIntBE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) {
          const maxBytes = Math.pow(2, 8 * byteLength2) - 1;
          checkInt(this, value, offset, byteLength2, maxBytes, 0);
        }
        let i2 = byteLength2 - 1;
        let mul = 1;
        this[offset + i2] = value & 255;
        while (--i2 >= 0 && (mul *= 256)) {
          this[offset + i2] = value / mul & 255;
        }
        return offset + byteLength2;
      };
      Buffer6.prototype.writeUint8 = Buffer6.prototype.writeUInt8 = function writeUInt8(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 1, 255, 0);
        this[offset] = value & 255;
        return offset + 1;
      };
      Buffer6.prototype.writeUint16LE = Buffer6.prototype.writeUInt16LE = function writeUInt16LE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
        this[offset] = value & 255;
        this[offset + 1] = value >>> 8;
        return offset + 2;
      };
      Buffer6.prototype.writeUint16BE = Buffer6.prototype.writeUInt16BE = function writeUInt16BE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
        this[offset] = value >>> 8;
        this[offset + 1] = value & 255;
        return offset + 2;
      };
      Buffer6.prototype.writeUint32LE = Buffer6.prototype.writeUInt32LE = function writeUInt32LE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
        this[offset + 3] = value >>> 24;
        this[offset + 2] = value >>> 16;
        this[offset + 1] = value >>> 8;
        this[offset] = value & 255;
        return offset + 4;
      };
      Buffer6.prototype.writeUint32BE = Buffer6.prototype.writeUInt32BE = function writeUInt32BE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
        this[offset] = value >>> 24;
        this[offset + 1] = value >>> 16;
        this[offset + 2] = value >>> 8;
        this[offset + 3] = value & 255;
        return offset + 4;
      };
      function wrtBigUInt64LE(buf, value, offset, min, max2) {
        checkIntBI(value, min, max2, buf, offset, 7);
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
      function wrtBigUInt64BE(buf, value, offset, min, max2) {
        checkIntBI(value, min, max2, buf, offset, 7);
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
      Buffer6.prototype.writeBigUInt64LE = defineBigIntMethod(function writeBigUInt64LE(value, offset = 0) {
        return wrtBigUInt64LE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
      });
      Buffer6.prototype.writeBigUInt64BE = defineBigIntMethod(function writeBigUInt64BE(value, offset = 0) {
        return wrtBigUInt64BE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
      });
      Buffer6.prototype.writeIntLE = function writeIntLE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) {
          const limit = Math.pow(2, 8 * byteLength2 - 1);
          checkInt(this, value, offset, byteLength2, limit - 1, -limit);
        }
        let i2 = 0;
        let mul = 1;
        let sub = 0;
        this[offset] = value & 255;
        while (++i2 < byteLength2 && (mul *= 256)) {
          if (value < 0 && sub === 0 && this[offset + i2 - 1] !== 0) {
            sub = 1;
          }
          this[offset + i2] = (value / mul >> 0) - sub & 255;
        }
        return offset + byteLength2;
      };
      Buffer6.prototype.writeIntBE = function writeIntBE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) {
          const limit = Math.pow(2, 8 * byteLength2 - 1);
          checkInt(this, value, offset, byteLength2, limit - 1, -limit);
        }
        let i2 = byteLength2 - 1;
        let mul = 1;
        let sub = 0;
        this[offset + i2] = value & 255;
        while (--i2 >= 0 && (mul *= 256)) {
          if (value < 0 && sub === 0 && this[offset + i2 + 1] !== 0) {
            sub = 1;
          }
          this[offset + i2] = (value / mul >> 0) - sub & 255;
        }
        return offset + byteLength2;
      };
      Buffer6.prototype.writeInt8 = function writeInt8(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 1, 127, -128);
        if (value < 0) value = 255 + value + 1;
        this[offset] = value & 255;
        return offset + 1;
      };
      Buffer6.prototype.writeInt16LE = function writeInt16LE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
        this[offset] = value & 255;
        this[offset + 1] = value >>> 8;
        return offset + 2;
      };
      Buffer6.prototype.writeInt16BE = function writeInt16BE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
        this[offset] = value >>> 8;
        this[offset + 1] = value & 255;
        return offset + 2;
      };
      Buffer6.prototype.writeInt32LE = function writeInt32LE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
        this[offset] = value & 255;
        this[offset + 1] = value >>> 8;
        this[offset + 2] = value >>> 16;
        this[offset + 3] = value >>> 24;
        return offset + 4;
      };
      Buffer6.prototype.writeInt32BE = function writeInt32BE(value, offset, noAssert) {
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
      Buffer6.prototype.writeBigInt64LE = defineBigIntMethod(function writeBigInt64LE(value, offset = 0) {
        return wrtBigUInt64LE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
      });
      Buffer6.prototype.writeBigInt64BE = defineBigIntMethod(function writeBigInt64BE(value, offset = 0) {
        return wrtBigUInt64BE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
      });
      function checkIEEE754(buf, value, offset, ext, max2, min) {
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
      Buffer6.prototype.writeFloatLE = function writeFloatLE(value, offset, noAssert) {
        return writeFloat(this, value, offset, true, noAssert);
      };
      Buffer6.prototype.writeFloatBE = function writeFloatBE(value, offset, noAssert) {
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
      Buffer6.prototype.writeDoubleLE = function writeDoubleLE(value, offset, noAssert) {
        return writeDouble(this, value, offset, true, noAssert);
      };
      Buffer6.prototype.writeDoubleBE = function writeDoubleBE(value, offset, noAssert) {
        return writeDouble(this, value, offset, false, noAssert);
      };
      Buffer6.prototype.copy = function copy(target, targetStart, start, end) {
        if (!Buffer6.isBuffer(target)) throw new TypeError("argument should be a Buffer");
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
      Buffer6.prototype.fill = function fill(val, start, end, encoding) {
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
          if (typeof encoding === "string" && !Buffer6.isEncoding(encoding)) {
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
        let i2;
        if (typeof val === "number") {
          for (i2 = start; i2 < end; ++i2) {
            this[i2] = val;
          }
        } else {
          const bytes = Buffer6.isBuffer(val) ? val : Buffer6.from(val, encoding);
          const len = bytes.length;
          if (len === 0) {
            throw new TypeError('The value "' + val + '" is invalid for argument "value"');
          }
          for (i2 = 0; i2 < end - start; ++i2) {
            this[i2 + start] = bytes[i2 % len];
          }
        }
        return this;
      };
      var errors = {};
      function E2(sym, getMessage, Base) {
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
      E2(
        "ERR_BUFFER_OUT_OF_BOUNDS",
        function(name) {
          if (name) {
            return `${name} is outside of buffer bounds`;
          }
          return "Attempt to access memory outside buffer bounds";
        },
        RangeError
      );
      E2(
        "ERR_INVALID_ARG_TYPE",
        function(name, actual) {
          return `The "${name}" argument must be of type number. Received type ${typeof actual}`;
        },
        TypeError
      );
      E2(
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
        let i2 = val.length;
        const start = val[0] === "-" ? 1 : 0;
        for (; i2 >= start + 4; i2 -= 3) {
          res = `_${val.slice(i2 - 3, i2)}${res}`;
        }
        return `${val.slice(0, i2)}${res}`;
      }
      function checkBounds(buf, offset, byteLength2) {
        validateNumber(offset, "offset");
        if (buf[offset] === void 0 || buf[offset + byteLength2] === void 0) {
          boundsError(offset, buf.length - (byteLength2 + 1));
        }
      }
      function checkIntBI(value, min, max2, buf, offset, byteLength2) {
        if (value > max2 || value < min) {
          const n = typeof min === "bigint" ? "n" : "";
          let range;
          if (byteLength2 > 3) {
            if (min === 0 || min === BigInt(0)) {
              range = `>= 0${n} and < 2${n} ** ${(byteLength2 + 1) * 8}${n}`;
            } else {
              range = `>= -(2${n} ** ${(byteLength2 + 1) * 8 - 1}${n}) and < 2 ** ${(byteLength2 + 1) * 8 - 1}${n}`;
            }
          } else {
            range = `>= ${min}${n} and <= ${max2}${n}`;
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
      function utf8ToBytes2(string, units) {
        units = units || Infinity;
        let codePoint;
        const length = string.length;
        let leadSurrogate = null;
        const bytes = [];
        for (let i2 = 0; i2 < length; ++i2) {
          codePoint = string.charCodeAt(i2);
          if (codePoint > 55295 && codePoint < 57344) {
            if (!leadSurrogate) {
              if (codePoint > 56319) {
                if ((units -= 3) > -1) bytes.push(239, 191, 189);
                continue;
              } else if (i2 + 1 === length) {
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
        for (let i2 = 0; i2 < str.length; ++i2) {
          byteArray.push(str.charCodeAt(i2) & 255);
        }
        return byteArray;
      }
      function utf16leToBytes(str, units) {
        let c, hi, lo;
        const byteArray = [];
        for (let i2 = 0; i2 < str.length; ++i2) {
          if ((units -= 2) < 0) break;
          c = str.charCodeAt(i2);
          hi = c >> 8;
          lo = c % 256;
          byteArray.push(lo);
          byteArray.push(hi);
        }
        return byteArray;
      }
      function base64ToBytes(str) {
        return base64.toByteArray(base64clean(str));
      }
      function blitBuffer(src, dst, offset, length) {
        let i2;
        for (i2 = 0; i2 < length; ++i2) {
          if (i2 + offset >= dst.length || i2 >= src.length) break;
          dst[i2 + offset] = src[i2];
        }
        return i2;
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
        for (let i2 = 0; i2 < 16; ++i2) {
          const i16 = i2 * 16;
          for (let j = 0; j < 16; ++j) {
            table[i16 + j] = alphabet[i2] + alphabet[j];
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
      (function(root, factory) {
        const api2 = factory();
        if (typeof module === "object") module.exports = api2;
        else root.StoryData = api2;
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
        function assets(project2) {
          validateIllustrations(project2.sceneIllustrations);
          return Object.fromEntries(Object.entries(project2.sceneIllustrations || {}).filter(([id]) => project2.scenes.some((s) => s.id === id)).map(([id, image]) => [assetName(id, image), image]));
        }
        function toHistory(project2) {
          validateIllustrations(project2.sceneIllustrations);
          const rule = (choice) => Object.fromEntries(["ajout", "besoin"].filter((key) => choice[key]?.trim()).map((key) => [key, choice[key].trim()]));
          const objets = [...new Set(project2.scenes.flatMap((scene) => scene.choices.flatMap((choice) => Object.values(rule(choice)))))];
          return { version: 1, titre: project2.submission?.titre || project2.name, depart: project2.scenes.find((scene) => scene.type === "debut")?.id || project2.scenes[0].id, objets, scenes: Object.fromEntries(project2.scenes.map((scene) => [scene.id, { titre: scene.title, texte: scene.text, fin: scene.type === "fin", ...project2.sceneIllustrations?.[scene.id] ? { illustration: { src: assetName(scene.id, project2.sceneIllustrations[scene.id]).slice(7), alt: project2.sceneIllustrations[scene.id].alt } } : {}, choix: Object.fromEntries(scene.choices.map((choice, index) => ["choix" + (index + 1), { label: choice.label, destination: choice.target, effetNarratif: choice.effect, ...rule(choice) }])) }])) };
        }
        function notebookImages(doc) {
          const images = [];
          function visit(node) {
            if (node?.type === "image" && imagePattern.test(node.attrs?.src || "")) images.push({ src: node.attrs.src, alt: String(node.attrs.alt || "Illustration de mon r\xE9cit").slice(0, 1e3) });
            (node?.content || []).forEach(visit);
          }
          visit(doc);
          return images;
        }
        return { toHistory, validateIllustrations, notebookImages, assetName, assets };
      });
    }
  });

  // Sources/deadlines.js
  var require_deadlines = __commonJS({
    "Sources/deadlines.js"(exports, module) {
      init_buffer_inject();
      (function(root, factory) {
        const api2 = factory();
        if (typeof module === "object" && module.exports) module.exports = api2;
        else {
          root.DeclicDeadlines = api2;
          root.installDeadlines = api2.installDeadlines;
          root.refreshDeadlines = api2.refreshDeadlines;
        }
      })(typeof globalThis !== "undefined" ? globalThis : exports, function() {
        "use strict";
        const kinds = ["exercice", "\xE9tape", "remise", "butoir", "pr\xE9sentation", "essai", "retour professeur"];
        let installed = false;
        function validDate(value) {
          if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
          const [year, month, day] = value.split("-").map(Number);
          if (year < 1 || month < 1 || month > 12) return false;
          const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0), days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
          return day >= 1 && day <= days[month - 1];
        }
        function todayKey(date = /* @__PURE__ */ new Date()) {
          const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Brussels", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date), part = (type) => parts.find((value) => value.type === type).value;
          return part("year") + "-" + part("month") + "-" + part("day");
        }
        function tomorrowKey(value) {
          if (!validDate(value)) return null;
          let [year, month, day] = value.split("-").map(Number);
          day++;
          let result = [year, String(month).padStart(2, "0"), String(day).padStart(2, "0")].join("-");
          if (!validDate(result)) {
            day = 1;
            month++;
            if (month > 12) {
              month = 1;
              year++;
            }
            result = String(year).padStart(4, "0") + "-" + String(month).padStart(2, "0") + "-" + String(day).padStart(2, "0");
          }
          return validDate(result) ? result : null;
        }
        function displayDate(value) {
          return validDate(value) ? value.slice(8, 10) + "/" + value.slice(5, 7) + "/" + value.slice(0, 4) : "";
        }
        function validate(entry) {
          if (!entry || typeof entry !== "object" || !Number.isSafeInteger(entry.id) || entry.id < 1) throw Error("Cette \xE9ch\xE9ance a besoin d\u2019un identifiant.");
          if (typeof entry.title !== "string" || !entry.title.trim() || entry.title.trim().length > 160) throw Error("\xC9cris un titre de 1 \xE0 160 caract\xE8res.");
          if (!validDate(entry.dueDate)) throw Error("Choisis une date de remise r\xE9elle dans le calendrier.");
          if (!kinds.includes(entry.kind)) throw Error("Choisis un type de rendez-vous ou de remise.");
          if (typeof entry.note !== "string" || entry.note.length > 2e3) throw Error("La note peut contenir jusqu\u2019\xE0 2 000 caract\xE8res.");
          if (typeof entry.done !== "boolean") throw Error("Indique si cette \xE9ch\xE9ance est termin\xE9e.");
          return { id: entry.id, title: entry.title.trim(), dueDate: entry.dueDate, kind: entry.kind, note: entry.note, done: entry.done };
        }
        function normalize(value) {
          if (!Array.isArray(value)) return [];
          const result = [], ids = /* @__PURE__ */ new Set();
          for (const entry of value) {
            if (result.length >= 50) break;
            try {
              const item = validate(entry);
              if (!ids.has(item.id)) {
                result.push(item);
                ids.add(item.id);
              }
            } catch {
            }
          }
          return result;
        }
        function sort(value) {
          return normalize(value).sort((a, b) => Number(a.done) - Number(b.done) || a.dueDate.localeCompare(b.dueDate) || a.id - b.id);
        }
        function label(entry, today = todayKey()) {
          if (entry?.done) return "Termin\xE9e";
          if (!validDate(entry?.dueDate)) return "Aucune date renseign\xE9e";
          if (entry.dueDate === today) return "Aujourd\u2019hui";
          if (entry.dueDate === tomorrowKey(today)) return "Demain";
          if (entry.dueDate < today) return "En retard \xB7 " + displayDate(entry.dueDate);
          return (["pr\xE9sentation", "essai", "retour professeur", "\xE9tape"].includes(entry.kind) ? "Pr\xE9vu le " : "\xC0 remettre le ") + displayDate(entry.dueDate);
        }
        function upcoming(value, today = todayKey()) {
          return sort(value).filter((entry) => !entry.done && entry.dueDate >= today).slice(0, 3);
        }
        function escape(value) {
          return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
        }
        function currentProject() {
          return typeof project !== "undefined" ? project : null;
        }
        function refreshDeadlines() {
          if (typeof document === "undefined") return;
          const owner = currentProject(), button = document.querySelector("#deadlineButton"), reminder = document.querySelector("#deadlineReminder");
          if (button) {
            button.disabled = !owner;
            button.title = owner ? "Noter ou modifier mes dates de remise" : "Cr\xE9e un dossier pour noter tes dates de remise";
          }
          const items = sort(owner?.deadlines), next = items.find((item) => !item.done), today = todayKey();
          if (reminder) {
            reminder.hidden = !next;
            const text = next ? label(next, today) + " : " + next.title : "";
            if (reminder.textContent !== text) {
              reminder.textContent = text;
              reminder.setAttribute("aria-label", text + " \xB7 Ouvrir mes \xE9ch\xE9ances");
            }
            reminder.dataset.state = next ? next.dueDate < today ? "late" : next.dueDate === today ? "today" : "future" : "";
          }
          const home = typeof page !== "undefined" && page === "home", old = document.querySelector("#deadlinesHome"), coming = upcoming(items, today);
          if (!owner || !home || !coming.length) {
            old?.remove();
            return;
          }
          const content2 = document.querySelector("#content");
          if (!content2) return;
          const panel = old || document.createElement("section");
          panel.id = "deadlinesHome";
          panel.className = "panel deadlines-home";
          panel.innerHTML = '<div class="deadlines-home-heading"><h2>Mes prochaines dates</h2><button type="button" id="deadlinesHomeOpen">Voir toutes mes \xE9ch\xE9ances</button></div><ul>' + coming.map((item) => '<li><span class="deadline-kind">' + escape(item.kind) + "</span><strong>" + escape(item.title) + "</strong><span>" + escape(label(item, today)) + "</span></li>").join("") + "</ul><p>Tu notes ici les dates donn\xE9es par ton professeur. Tu peux les modifier si elles changent.</p>";
          if (!old) {
            const intro = content2.querySelector(".intro");
            if (intro) intro.after(panel);
            else content2.prepend(panel);
          }
          panel.querySelector("#deadlinesHomeOpen").onclick = openDialog;
        }
        function openDialog() {
          const owner = currentProject();
          if (!owner) {
            if (typeof toast === "function") toast("Cr\xE9e ton dossier pour noter tes dates de remise.");
            return;
          }
          if (typeof api === "function") api("ideHide").catch(() => {
          });
          if (typeof ideShowing !== "undefined") ideShowing = false;
          const body = document.querySelector("#suiteDialogBody"), dialog = document.querySelector("#suiteDialog");
          if (!body || !dialog) return;
          body.innerHTML = '<h2>Mes \xE9ch\xE9ances</h2><p>Recopie une date donn\xE9e par ton professeur pour un exercice, une \xE9tape, une remise, un essai, une pr\xE9sentation ou un retour. Tu peux noter une date pass\xE9e ou \xE0 venir et la modifier ensuite. Aucune date n\u2019est choisie pour toi.</p><form id="deadlineForm" class="deadline-form"><h3 id="deadlineFormHeading">Ajouter une date</h3><label for="deadlineTitle">Ce que je dois pr\xE9parer<input id="deadlineTitle" name="title" required maxlength="160" placeholder="Exemple : remettre mon sc\xE9nario"></label><div class="deadline-form-row"><label for="deadlineDate">Date donn\xE9e par le professeur<input id="deadlineDate" name="dueDate" type="date" required></label><label for="deadlineKind">Type<select id="deadlineKind" name="kind"><option value="exercice">Exercice</option><option value="\xE9tape" selected>\xC9tape du projet</option><option value="remise">Remise</option><option value="butoir">Date butoir</option><option value="pr\xE9sentation">Pr\xE9sentation</option><option value="essai">Essai / relecture</option><option value="retour professeur">Retour du professeur</option></select></label></div><label for="deadlineNote">Ma note, si n\xE9cessaire<textarea id="deadlineNote" name="note" rows="2" maxlength="2000" placeholder="Ce que je veux garder en t\xEAte"></textarea></label><div class="toolbar"><button id="deadlineSubmit" type="submit" class="primary">Ajouter l\u2019\xE9ch\xE9ance</button><button id="deadlineCancelEdit" type="button" hidden>Annuler la modification</button></div></form><p id="deadlineStatus" role="status" aria-live="polite"></p><section class="deadline-list-section" aria-labelledby="deadlineListTitle"><h3 id="deadlineListTitle">Les dates de mon dossier</h3><div id="deadlineList"></div></section>';
          const q = (selector) => body.querySelector(selector);
          let editingId = null;
          const alive = () => owner === currentProject() && body.contains(q("#deadlineForm"));
          const feedback = (text) => {
            q("#deadlineStatus").textContent = text;
          };
          function reset() {
            editingId = null;
            q("#deadlineForm").reset();
            q("#deadlineDate").value = "";
            q("#deadlineCancelEdit").hidden = true;
            q("#deadlineSubmit").textContent = "Ajouter l\u2019\xE9ch\xE9ance";
            q("#deadlineFormHeading").textContent = "Ajouter une date";
          }
          function save(items, message) {
            owner.deadlines = items;
            if (typeof changed === "function") changed();
            draw();
            refreshDeadlines();
            feedback(message);
          }
          function draw() {
            const items = sort(owner.deadlines), today = todayKey();
            q("#deadlineList").innerHTML = items.length ? items.map((item) => '<article class="deadline-card ' + (item.done ? "deadline-done" : "") + '" data-deadline-id="' + item.id + '"><div class="deadline-card-heading"><span class="deadline-kind">' + escape(item.kind) + "</span><h4>" + escape(item.title) + '</h4></div><p class="deadline-date" data-state="' + (item.done ? "done" : item.dueDate < today ? "late" : item.dueDate === today ? "today" : "future") + '"><time datetime="' + item.dueDate + '">' + displayDate(item.dueDate) + "</time><strong>" + escape(label(item, today)) + "</strong></p>" + (item.note ? '<p class="deadline-note">' + escape(item.note) + "</p>" : "") + '<div class="toolbar"><button type="button" data-deadline-edit="' + item.id + '" aria-label="Modifier : ' + escape(item.title) + '">Modifier</button><button type="button" data-deadline-toggle="' + item.id + '" aria-label="' + (item.done ? "Rouvrir" : "Terminer") + " : " + escape(item.title) + '">' + (item.done ? "Rouvrir" : "Marquer comme termin\xE9e") + '</button><button type="button" data-deadline-delete="' + item.id + '" class="danger" aria-label="Supprimer : ' + escape(item.title) + '">Supprimer</button></div></article>').join("") : '<p class="deadline-empty">Aucune date not\xE9e. Commence par un titre et la date annonc\xE9e par ton professeur ; tu pourras ajouter les autres ensuite.</p>';
            q("#deadlineList").querySelectorAll("[data-deadline-edit]").forEach((button) => button.onclick = () => {
              if (!alive()) return;
              const item = normalize(owner.deadlines).find((item2) => item2.id === Number(button.dataset.deadlineEdit));
              if (!item) return;
              editingId = item.id;
              q("#deadlineTitle").value = item.title;
              q("#deadlineDate").value = item.dueDate;
              q("#deadlineKind").value = item.kind;
              q("#deadlineNote").value = item.note;
              q("#deadlineCancelEdit").hidden = false;
              q("#deadlineSubmit").textContent = "Enregistrer la modification";
              q("#deadlineFormHeading").textContent = "Modifier une date";
              feedback("Tu modifies cette \xE9ch\xE9ance. Les autres dates restent conserv\xE9es.");
              q("#deadlineTitle").focus();
            });
            q("#deadlineList").querySelectorAll("[data-deadline-toggle]").forEach((button) => button.onclick = () => {
              if (!alive()) return;
              const id = Number(button.dataset.deadlineToggle), items2 = normalize(owner.deadlines).map((item) => item.id === id ? { ...item, done: !item.done } : item);
              save(items2, "\xC9tat de l\u2019\xE9ch\xE9ance mis \xE0 jour.");
            });
            q("#deadlineList").querySelectorAll("[data-deadline-delete]").forEach((button) => button.onclick = () => {
              if (!alive()) return;
              const id = Number(button.dataset.deadlineDelete);
              if (editingId === id) reset();
              save(normalize(owner.deadlines).filter((item) => item.id !== id), "\xC9ch\xE9ance supprim\xE9e de ce dossier.");
            });
          }
          q("#deadlineCancelEdit").onclick = () => {
            reset();
            feedback("Modification annul\xE9e. La date enregistr\xE9e est conserv\xE9e.");
          };
          q("#deadlineForm").onsubmit = (event) => {
            event.preventDefault();
            if (!alive()) return;
            try {
              const items = normalize(owner.deadlines);
              if (editingId === null && items.length >= 50) throw Error("Tu as d\xE9j\xE0 50 \xE9ch\xE9ances dans ce dossier. Retire une ancienne date pour en ajouter une autre.");
              const existing = items.find((item2) => item2.id === editingId), id = editingId ?? Math.max(0, ...items.map((item2) => item2.id)) + 1, item = validate({ id, title: q("#deadlineTitle").value, dueDate: q("#deadlineDate").value, kind: q("#deadlineKind").value, note: q("#deadlineNote").value, done: existing?.done || false }), updating = editingId !== null;
              save(updating ? items.map((entry) => entry.id === id ? item : entry) : [...items, item], updating ? "\xC9ch\xE9ance modifi\xE9e." : "\xC9ch\xE9ance ajout\xE9e \xE0 ton dossier.");
              reset();
              q("#deadlineTitle").focus();
            } catch (error) {
              feedback(error.message);
            }
          };
          draw();
          if (!dialog.open) dialog.showModal();
          q("#deadlineTitle").focus();
        }
        function installDeadlines() {
          if (typeof document === "undefined") return;
          const actions = document.querySelector(".top-actions");
          if (!actions) return;
          if (!document.querySelector("#deadlineButton")) {
            const button = document.createElement("button");
            button.id = "deadlineButton";
            button.type = "button";
            button.textContent = "Mes \xE9ch\xE9ances";
            button.onclick = openDialog;
            actions.append(button);
          }
          if (!document.querySelector("#deadlineReminder")) {
            const reminder = document.createElement("button");
            reminder.id = "deadlineReminder";
            reminder.type = "button";
            reminder.hidden = true;
            reminder.setAttribute("aria-label", "Ouvrir ma prochaine \xE9ch\xE9ance");
            reminder.onclick = openDialog;
            document.querySelector(".topbar")?.append(reminder);
          }
          if (!installed) {
            window.addEventListener("focus", refreshDeadlines);
            window.setInterval(refreshDeadlines, 6e4);
            installed = true;
          }
          refreshDeadlines();
        }
        return { validDate, todayKey, tomorrowKey, displayDate, validate, normalize, sort, label, upcoming, installDeadlines, refreshDeadlines };
      });
    }
  });

  // Sources/brief-life.js
  var require_brief_life = __commonJS({
    "Sources/brief-life.js"(exports, module) {
      init_buffer_inject();
      (function(root, factory) {
        const api2 = factory(typeof module === "object" ? require_domain() : root.Heros);
        if (typeof module === "object") module.exports = api2;
        else root.BriefLife = api2;
      })(typeof globalThis !== "undefined" ? globalThis : exports, function(D3) {
        "use strict";
        const esc = D3.escape;
        function validate(history) {
          if (!Array.isArray(history) || history.length > 100 || JSON.stringify(history).length > 16e6) throw Error("Le journal est limit\xE9 \xE0 100 versions et 16 Mo. Exporte tes versions pour les archiver.");
          for (const item of history) {
            if (!item || typeof item.title !== "string" || !item.title.trim() || item.title.length > 120 || typeof item.note !== "string" || item.note.length > 3e3 || typeof item.next !== "string" || item.next.length > 3e3 || typeof item.at !== "string" || !Number.isFinite(Date.parse(item.at)) || !item.fields || typeof item.fields !== "object" || Array.isArray(item.fields)) throw Error("Version de cahier invalide.");
            for (const [key] of D3.fields) if (typeof item.fields[key] !== "string" || item.fields[key].length > 1e5) throw Error("Rubrique de version invalide.");
            if (!Array.isArray(item.dates) || item.dates.length > 50) throw Error("Dates de version invalides.");
            const dates = typeof module === "object" ? require_deadlines() : globalThis.DeclicDeadlines;
            for (const value of item.dates) dates.validate(value);
            if (!Array.isArray(item.changed) || item.changed.length > 20 || item.changed.some((key) => !D3.fields.some((f) => f[0] === key))) throw Error("Liste de rubriques modifi\xE9es invalide.");
          }
          return history;
        }
        function capture(project2, title, note, next, at = (/* @__PURE__ */ new Date()).toISOString()) {
          const history = project2.briefHistory || [];
          validate(history);
          const fields = Object.fromEntries(D3.fields.map(([key]) => [key, D3.resolvedField(project2, key)]));
          const previous = history.at(-1), changed2 = D3.fields.filter(([key]) => fields[key] !== previous?.fields[key]).map(([key]) => key);
          const item = { title: title.trim(), note: note.trim(), next: next.trim(), at, fields, dates: JSON.parse(JSON.stringify(project2.deadlines || [])), changed: changed2 };
          const result = [...history, item];
          validate(result);
          return result;
        }
        function date(value) {
          return new Date(value).toLocaleString("fr-BE", { timeZone: "Europe/Brussels" });
        }
        function datesHTML(dates) {
          return dates?.length ? "<ul>" + dates.map((d) => "<li>" + esc(d.dueDate) + " \u2014 " + esc(d.kind) + " : " + esc(d.title) + (d.done ? " (termin\xE9)" : "") + (d.note ? " \xB7 " + esc(d.note) : "") + "</li>").join("") + "</ul>" : "<p>Aucune date encore annonc\xE9e ou renseign\xE9e.</p>";
        }
        function html(project2) {
          const history = project2.briefHistory || [];
          return "<section><h2>Mon cahier au fil de l\u2019ann\xE9e</h2><h3>Mes dates de projet actuelles</h3>" + datesHTML(project2.deadlines) + "<p>Les dates de projet sont saisies d\u2019apr\xE8s les annonces du professeur. Les dates de r\xE9vision ci-dessous indiquent quand une version du cahier a \xE9t\xE9 conserv\xE9e.</p>" + history.map((v, i2) => "<article><h3>Version " + (i2 + 1) + " \u2014 " + esc(v.title) + "</h3><p>" + esc(date(v.at)) + "</p><p><strong>Ce que j\u2019ai appris ou chang\xE9 :</strong><br>" + esc(v.note || "Non pr\xE9cis\xE9.") + "</p><p><strong>Ma prochaine action :</strong><br>" + esc(v.next || "\xC0 pr\xE9ciser.") + "</p><p>Rubriques enrichies : " + esc((v.changed || []).map((k) => D3.fields.find((f) => f[0] === k)?.[1] || k).join(" ; ") || "R\xE9flexion ou point de suivi sans changement de rubrique.") + "</p></article>").join("") + "</section>";
        }
        function versionDocument(project2, index) {
          const v = project2.briefHistory[index];
          return '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(v.title) + "</title><style>body{font:18px/1.7 system-ui;max-width:900px;margin:auto;padding:24px;color:#18334a}p{white-space:pre-wrap;overflow-wrap:anywhere}section{border-top:1px solid #c8d6e2;margin:25px 0}</style><h1>" + esc(project2.name) + " \u2014 " + esc(v.title) + "</h1><p>Version conserv\xE9e le " + esc(date(v.at)) + "</p><p>" + esc(v.note) + "</p><p>Prochaine action : " + esc(v.next) + "</p><h2>Dates connues lors de cette version</h2>" + datesHTML(v.dates) + D3.fields.map(([key, title]) => "<section><h2>" + esc(title) + "</h2><p>" + esc(v.fields[key] || "\xC0 pr\xE9ciser \xE0 cette \xE9tape.") + "</p></section>").join("") + "</html>";
        }
        return { validate, capture, html, datesHTML, versionDocument };
      });
      if (typeof document !== "undefined") {
        document.querySelector("#suiteDialog")?.addEventListener("close", () => {
          const dates = document.querySelector("#lifeDatesList");
          if (dates && project) dates.innerHTML = BriefLife.datesHTML(project.deadlines);
        });
        window.installBriefLife = function() {
          if (!project || document.querySelector("#briefLifeOpen")) return;
          const bar = document.createElement("div");
          bar.className = "toolbar";
          bar.innerHTML = '<button id="briefLifeOpen">Mon cahier au fil de l\u2019ann\xE9e</button><button id="briefLifeDates">Noter les dates donn\xE9es par mon professeur</button>';
          content.prepend(bar);
          bar.querySelector("#briefLifeOpen").onclick = renderBriefLife;
          bar.querySelector("#briefLifeDates").onclick = () => document.querySelector("#deadlineButton").click();
        };
        window.renderBriefLife = function() {
          const owner = project;
          if (!owner) return;
          api("ideHide").catch(() => {
          });
          ideShowing = false;
          const history = owner.briefHistory || [], draft = owner.briefReflection || { title: "", note: "", next: "" };
          content.innerHTML = '<section class="first-heading"><span aria-hidden="true">\u{1F331}</span><div><h1>Mon cahier grandit avec mon projet</h1><p>Tu peux modifier toutes tes intentions pendant l\u2019ann\xE9e. Garde une version aux moments utiles, explique tes d\xE9cisions et choisis ta prochaine action.</p></div></section><div class="toolbar"><button id="lifeReturn">Continuer mon cahier guid\xE9</button><button id="lifeDetailed">\xC9toffer les rubriques d\xE9taill\xE9es</button><button id="lifeDates">Noter ou modifier une date annonc\xE9e</button></div><section class="panel"><h2>Mes dates de projet</h2><div id="lifeDatesList">' + BriefLife.datesHTML(owner.deadlines) + '</div><p>Aucune date butoir n\u2019est invent\xE9e. Recopie la date et la consigne donn\xE9es par ton professeur ; une date de r\xE9vision du cahier reste une information diff\xE9rente.</p></section><section class="panel"><h2>Ce que je peux pr\xE9ciser apr\xE8s un apprentissage</h2><div class="first-path">' + [["HTML", "maquettes", "Quels contenus et quelles pages ?"], ["CSS", "responsive", "Comment adapter la lecture aux \xE9crans ?"], ["JavaScript", "mecaniques", "Quelles actions et quelles r\xE9actions ?"], ["PHP / JSON", "donnees", "Que garder et comment le ranger ?"], ["Essais", "tests", "Qu\u2019ai-je test\xE9 et corrig\xE9 ?"]].map(([title, key, help]) => '<button data-life-field="' + key + '"><strong>' + title + "</strong><br>" + help + "</button>").join("") + '</div><p>Tu choisis la rubrique utile \xE0 ce que tu viens d\u2019apprendre. Une nouvelle notion ne rend pas ton premier brouillon faux : elle permet de le pr\xE9ciser.</p></section><section class="panel"><h2>Garder une version de mon cahier</h2><form id="lifeForm"><label>Nom du point d\u2019\xE9tape<input id="lifeTitle" maxlength="120" required placeholder="Exemple : mes premiers \xE9crans HTML" value="' + E(draft.title) + '"></label><label>Ce que j\u2019ai appris, pr\xE9cis\xE9 ou chang\xE9, et pourquoi<textarea id="lifeNote" rows="3" maxlength="3000">' + E(draft.note) + '</textarea></label><label>Ma prochaine petite action<textarea id="lifeNext" rows="2" maxlength="3000">' + E(draft.next) + '</textarea></label><button class="primary">Conserver cette version dat\xE9e</button></form><p id="lifeStatus" role="status">Le cahier courant reste modifiable. Une version conserv\xE9e garde ses r\xE9ponses et les dates connues \xE0 ce moment-l\xE0. Garde des versions aux \xE9tapes utiles plut\xF4t qu\u2019\xE0 chaque frappe.</p></section><section class="panel"><h2>Mon cheminement</h2><div id="lifeHistory">' + (history.length ? history.map((v, i2) => '<article class="life-version"><h3>' + E(v.title) + "</h3><p>" + E(new Date(v.at).toLocaleString("fr-BE", { timeZone: "Europe/Brussels" })) + "</p><p>" + E(v.note) + "</p><p>Prochaine action : " + E(v.next) + '</p><button data-life-version="' + i2 + '">Enregistrer cette version du cahier (HTML)</button></article>').reverse().join("") : "<p>Ta premi\xE8re version appara\xEEtra ici. Tu peux conserver ton id\xE9e de d\xE9part, puis revenir apr\xE8s un apprentissage, une relecture ou un retour du professeur.</p>") + '</div><button id="lifeExport">Enregistrer mon cahier actuel avec son suivi (HTML)</button></section>';
          $("#lifeReturn").onclick = () => {
            window.fullBriefMode = false;
            navigate("brief");
          };
          $("#lifeDetailed").onclick = () => {
            window.fullBriefMode = true;
            navigate("brief");
          };
          $("#lifeDates").onclick = () => $("#deadlineButton").click();
          content.querySelectorAll("[data-life-field]").forEach((button) => button.onclick = () => {
            briefIndex = D.fields.findIndex((f) => f[0] === button.dataset.lifeField);
            window.fullBriefMode = true;
            navigate("brief");
          });
          for (const name of ["title", "note", "next"]) $("#life" + name[0].toUpperCase() + name.slice(1)).oninput = () => {
            owner.briefReflection = { title: $("#lifeTitle").value, note: $("#lifeNote").value, next: $("#lifeNext").value };
            changed();
          };
          $("#lifeForm").onsubmit = (event) => {
            event.preventDefault();
            try {
              owner.briefHistory = BriefLife.capture(owner, $("#lifeTitle").value, $("#lifeNote").value, $("#lifeNext").value);
              owner.briefReflection = { title: "", note: "", next: "" };
              changed();
              renderBriefLife();
              $("#lifeStatus").textContent = "Version dat\xE9e conserv\xE9e. Tu peux continuer \xE0 enrichir ton cahier ; cette version restera consultable et exportable.";
            } catch (error) {
              $("#lifeStatus").textContent = error.message;
            }
          };
          content.querySelectorAll("[data-life-version]").forEach((button) => button.onclick = () => safeExport("html", BriefLife.versionDocument(owner, Number(button.dataset.lifeVersion))));
          $("#lifeExport").onclick = () => safeExport("html", reportHTML(owner));
        };
      }
    }
  });

  // Sources/mockup-studio.js
  var require_mockup_studio = __commonJS({
    "Sources/mockup-studio.js"(exports, module) {
      init_buffer_inject();
      (function(root, factory) {
        const api2 = factory();
        if (typeof module === "object" && module.exports) module.exports = api2;
        else root.MockupStudio = api2;
      })(typeof globalThis !== "undefined" ? globalThis : exports, function() {
        "use strict";
        const BLOCKS = ["titre", "media", "recit", "choix", "inventaire", "sauvegarde"];
        const KINDS = { accueil: "Accueil", scene: "Sc\xE8ne", fin: "Fin" };
        const FORMATS = { mobile: "T\xE9l\xE9phone", wide: "Ordinateur" };
        const LABELS = { titre: "Titre", media: "Image et ambiance", recit: "R\xE9cit", choix: "Actions du joueur", inventaire: "\xC9tat et inventaire", sauvegarde: "Sauvegarde et navigation" };
        const TEXT_KEYS = BLOCKS.filter((key) => key !== "media");
        const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
        let renderSerial = 0;
        const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
        const clone = (value) => JSON.parse(JSON.stringify(value));
        const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
        function safeImage(src) {
          return typeof src === "string" && src.length <= Math.ceil(MAX_IMAGE_BYTES * 4 / 3) + 100 && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(src);
        }
        function firstImage(project2) {
          let result = null;
          function walk(node) {
            if (result || !node || typeof node !== "object") return;
            if (node.type === "image" && safeImage(node.attrs?.src)) result = { src: node.attrs.src, alt: String(node.attrs.alt || "") };
            for (const child of node.content || []) walk(child);
          }
          walk(project2.notebook?.doc);
          return result;
        }
        function sceneFor(project2, kind, id) {
          const scenes = project2.scenes || [];
          return scenes.find((scene) => scene.id === id) || scenes.find((scene) => kind === "fin" ? scene.type === "fin" : kind === "accueil" ? scene.type === "debut" : scene.type !== "fin") || scenes[0] || { id: "", title: "Une sc\xE8ne \xE0 \xE9crire", text: "", choices: [] };
        }
        function createScreen(project2, kind, format) {
          return { id: kind + "-" + format, kind, format, title: KINDS[kind] + " \u2014 " + FORMATS[format].toLowerCase(), sceneId: sceneFor(project2, kind).id, order: [...BLOCKS], texts: {}, image: null, notes: "" };
        }
        function create(project2) {
          return { version: 1, active: "accueil-mobile", screens: Object.keys(KINDS).flatMap((kind) => Object.keys(FORMATS).map((format) => createScreen(project2, kind, format))) };
        }
        function validate(state) {
          if (!state || Array.isArray(state) || state.version !== 1 || typeof state.active !== "string" || !Array.isArray(state.screens) || state.screens.length < 1 || state.screens.length > 6) throw Error("Les maquettes ne sont pas dans un format reconnu.");
          const ids = /* @__PURE__ */ new Set();
          for (const screen of state.screens) {
            if (!screen || !own(KINDS, screen.kind) || !own(FORMATS, screen.format) || screen.id !== screen.kind + "-" + screen.format || ids.has(screen.id)) throw Error("Une maquette poss\xE8de un type, un format ou un identifiant incorrect.");
            ids.add(screen.id);
            if (typeof screen.title !== "string" || screen.title.length > 160 || typeof screen.sceneId !== "string" || screen.sceneId.length > 25 || typeof screen.notes !== "string" || screen.notes.length > 1e4) throw Error("Le titre ou les notes de la maquette sont \xE0 v\xE9rifier.");
            if (!Array.isArray(screen.order) || screen.order.length !== BLOCKS.length || new Set(screen.order).size !== BLOCKS.length || screen.order.some((key) => !BLOCKS.includes(key))) throw Error("Les zones de la maquette sont \xE0 v\xE9rifier.");
            if (!screen.texts || Array.isArray(screen.texts) || typeof screen.texts !== "object" || Object.keys(screen.texts).some((key) => !TEXT_KEYS.includes(key) || typeof screen.texts[key] !== "string" || screen.texts[key].length > 4e3)) throw Error("Le texte personnalis\xE9 de la maquette est \xE0 v\xE9rifier.");
            if (screen.image !== null && (!screen.image || !safeImage(screen.image.src) || typeof screen.image.alt !== "string" || screen.image.alt.length > 1e3)) throw Error("Utilise une image PNG, JPEG ou WebP de moins de 4 Mo dans ta maquette.");
          }
          if (!ids.has(state.active)) throw Error("La maquette s\xE9lectionn\xE9e est introuvable.");
          return clone(state);
        }
        function normalize(project2, state = project2.mockups) {
          if (state === void 0 || state === null) return create(project2);
          const result = validate(state);
          for (const kind of Object.keys(KINDS)) for (const format of Object.keys(FORMATS)) if (!result.screens.some((screen) => screen.id === kind + "-" + format)) result.screens.push(createScreen(project2, kind, format));
          return result;
        }
        function moveBlock(order, id, destination) {
          if (!Array.isArray(order) || order.length !== BLOCKS.length || new Set(order).size !== BLOCKS.length || order.some((key) => !BLOCKS.includes(key))) throw Error("Ordre de zones invalide.");
          const next = [...order], from = next.indexOf(id);
          if (from === -1 || !Number.isInteger(destination)) return next;
          const target = Math.max(0, Math.min(next.length - 1, destination));
          next.splice(from, 1);
          next.splice(target, 0, id);
          return next;
        }
        function projectScreen(project2, screen) {
          const scene = sceneFor(project2, screen.kind, screen.sceneId);
          const defaults = {
            titre: screen.kind === "accueil" ? project2.name || "Mon aventure" : scene.title,
            recit: screen.kind === "accueil" ? project2.fields?.pitch || scene.text || "Pr\xE9sente le personnage, son but et le premier probl\xE8me." : scene.text || "\xC9cris ici le passage que le joueur d\xE9couvrira.",
            choix: screen.kind === "accueil" ? "Ton pr\xE9nom\nCommencer l\u2019aventure\nReprendre ma partie" : screen.kind === "fin" ? "Recommencer\nRetour \xE0 l\u2019accueil" : (scene.choices || []).map((choice) => choice.label || "Un choix \xE0 nommer").join("\n") || "Ajoute les choix dans ton logigramme.",
            inventaire: screen.kind === "accueil" ? "Une nouvelle aventure commence avec un sac vide." : screen.kind === "fin" ? "Montrer les objets conserv\xE9s et un court bilan du parcours." : "Le pr\xE9nom du joueur \xB7 les objets d\xE9j\xE0 obtenus",
            sauvegarde: screen.kind === "accueil" ? "Indiquer comment reprendre une partie." : screen.kind === "fin" ? "Retour \xE0 l\u2019accueil" : "Sauvegarder ma partie\nRetour \xE0 l\u2019accueil"
          };
          const text = Object.fromEntries(TEXT_KEYS.map((key) => [key, own(screen.texts, key) ? screen.texts[key] : String(defaults[key] || "")]));
          return { id: screen.id, kind: screen.kind, format: screen.format, title: screen.title, sceneId: scene.id, order: [...screen.order], text, image: screen.image || (screen.kind === "accueil" ? firstImage(project2) : null), notes: screen.notes };
        }
        function excerpt(text, length = 1e3) {
          return text.length > length ? text.slice(0, length).trimEnd() + "\u2026" : text;
        }
        function blockMarkup(data, key) {
          const text = esc(excerpt(data.text[key] || ""));
          if (key === "media") return data.image ? '<img src="' + esc(data.image.src) + '" alt="' + esc(data.image.alt) + '"><p class="mockup-image-caption">' + esc(data.image.alt || "Ajoute une description de cette image.") + "</p>" : '<div class="mockup-media-placeholder"><span aria-hidden="true">\u25A7</span><p>Une image utile pour ce moment du r\xE9cit</p></div>';
          if (key === "titre") return "<h3>" + text + "</h3>";
          if (key === "choix") return (data.text.choix || "").split("\n").filter(Boolean).map((label) => '<div class="mockup-preview-choice">' + esc(excerpt(label, 300)) + "</div>").join("");
          if (key === "sauvegarde") return '<p class="mockup-preview-links">' + text.replace(/\n/g, "<br>") + "</p>";
          return "<p>" + text.replace(/\n/g, "<br>") + "</p>";
        }
        function screenMarkup(project2, screen) {
          const data = projectScreen(project2, screen);
          return '<div class="mockup-page" data-format="' + data.format + '" aria-label="Maquette ' + esc(KINDS[data.kind]) + " " + esc(FORMATS[data.format]) + '">' + data.order.map((key) => '<section class="mockup-preview-block" data-zone="' + key + '"><span class="mockup-zone-name">' + LABELS[key] + "</span>" + blockMarkup(data, key) + "</section>").join("") + "</div>";
        }
        function wrap(text, max2) {
          const lines = [];
          for (const paragraph of String(text).split("\n")) {
            if (!paragraph) {
              lines.push("");
              continue;
            }
            let line = "";
            for (let word of paragraph.split(/\s+/)) {
              while (word.length > max2) {
                if (line) {
                  lines.push(line);
                  line = "";
                }
                lines.push(word.slice(0, max2));
                word = word.slice(max2);
              }
              if (!word) continue;
              if (line && line.length + word.length + 1 > max2) {
                lines.push(line);
                line = word;
              } else line += (line ? " " : "") + word;
            }
            if (line) lines.push(line);
          }
          return lines;
        }
        function layout(project2, screen) {
          const data = projectScreen(project2, screen), width = data.format === "mobile" ? 360 : 960, pad = 20, gap = 14, full = width - pad * 2, half = (full - gap) / 2;
          const entries2 = [];
          let y = 84, row = null;
          for (const key of data.order) {
            const wide = data.format === "wide" && !["titre", "media"].includes(key), w = wide ? half : full;
            const fontSize = key === "titre" ? 25 : 16, lineHeight = key === "titre" ? 31 : 24;
            const body = key === "media" ? data.image?.alt || "Une image utile pour ce moment du r\xE9cit" : excerpt(data.text[key] || "");
            const lines = wrap(body, Math.max(10, Math.floor((w - 28) / (fontSize * 0.54))));
            const h = key === "media" ? 210 + Math.min(lines.length, 4) * 20 : Math.max(78, 48 + lines.length * lineHeight);
            if (!wide && row) {
              y = row.y + row.h + gap;
              row = null;
            }
            if (wide && row) {
              entries2.push({ key, x: pad + half + gap, y: row.y, w, h, fontSize, lineHeight, lines });
              y = row.y + Math.max(row.h, h) + gap;
              row = null;
            } else if (wide) {
              entries2.push({ key, x: pad, y, w, h, fontSize, lineHeight, lines });
              row = { y, h };
            } else {
              entries2.push({ key, x: pad, y, w, h, fontSize, lineHeight, lines });
              y += h + gap;
            }
          }
          if (row) y = row.y + row.h + gap;
          return { data, width, height: y + 20, entries: entries2 };
        }
        function exportSvg(project2, screen) {
          const drawing = layout(project2, screen);
          const body = drawing.entries.map((entry) => {
            const { key, x: x2, y, w, h, lines, lineHeight, fontSize } = entry;
            let result = '<rect x="' + x2 + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="white" stroke="#9ab1c5"/><text x="' + (x2 + 14) + '" y="' + (y + 23) + '" fill="#4c6579" font-size="12">' + LABELS[key] + "</text>";
            if (key === "media") {
              if (drawing.data.image) result += '<image href="' + esc(drawing.data.image.src) + '" x="' + (x2 + 14) + '" y="' + (y + 36) + '" width="' + (w - 28) + '" height="160" preserveAspectRatio="xMidYMid slice"/>';
              else result += '<rect x="' + (x2 + 14) + '" y="' + (y + 36) + '" width="' + (w - 28) + '" height="160" fill="#e5eef6"/><path d="M' + (x2 + 28) + " " + (y + 172) + ' l50 -60 40 38 55 -75 60 97" fill="none" stroke="#6587a2" stroke-width="3"/>';
              result += lines.slice(0, 4).map((line, i2) => '<text x="' + (x2 + 14) + '" y="' + (y + 220 + i2 * 20) + '" font-size="13" fill="#4c6579">' + esc(line) + "</text>").join("");
            } else result += lines.map((line, i2) => '<text x="' + (x2 + 14) + '" y="' + (y + 52 + i2 * lineHeight) + '" font-size="' + fontSize + '" fill="#18334a"' + (key === "titre" ? ' font-weight="bold"' : "") + ">" + esc(line) + "</text>").join("");
            return result;
          }).join("");
          return '<svg xmlns="http://www.w3.org/2000/svg" width="' + drawing.width + '" height="' + drawing.height + '" viewBox="0 0 ' + drawing.width + " " + drawing.height + '" role="img" aria-label="' + esc(drawing.data.title) + '"><title>' + esc(drawing.data.title) + '</title><rect width="100%" height="100%" fill="#eef3f8"/><g font-family="Segoe UI,Arial,sans-serif"><text x="20" y="30" font-size="18" font-weight="bold" fill="#18334a">' + esc(excerpt(drawing.data.title, 70)) + '</text><text x="20" y="55" font-size="13" fill="#4c6579">' + esc(KINDS[drawing.data.kind] + " \xB7 " + FORMATS[drawing.data.format] + " \xB7 " + drawing.width + " px") + "</text>" + body + "</g></svg>";
        }
        function exportHTML(project2) {
          const state = normalize(project2);
          return '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Maquettes \u2014 ' + esc(project2.name) + '</title><style>body{font:16px/1.6 "Segoe UI",sans-serif;color:#18334a;background:#eef3f8;margin:2rem}main{max-width:1000px;margin:auto}article{margin:2rem 0;padding:1.5rem;background:white;border:1px solid #9ab1c5}img{max-width:100%;height:auto}.mockup-page{max-width:360px;background:#eef3f8;padding:16px}.mockup-page[data-format=wide]{max-width:960px;display:grid;grid-template-columns:1fr 1fr;gap:14px}.mockup-preview-block{background:white;border:1px solid #9ab1c5;border-radius:8px;padding:14px;margin:12px 0;overflow-wrap:anywhere;min-width:0}.mockup-preview-block[data-zone=titre],.mockup-preview-block[data-zone=media]{grid-column:1/-1}.mockup-zone-name{font-size:12px;color:#4c6579}.mockup-preview-choice{border:1px solid #174d7a;padding:10px;margin:8px 0}.mockup-media-placeholder{background:#e5eef6;padding:20px;text-align:center}.notes{white-space:pre-wrap}@media(max-width:600px){body{margin:1rem}.mockup-page[data-format=wide]{grid-template-columns:1fr}article{padding:.8rem}}</style><main><h1>Les \xE9crans de ' + esc(project2.name) + "</h1><p>Ces maquettes montrent l\u2019organisation pr\xE9vue. Les textes personnalis\xE9s appartiennent aux maquettes et ne remplacent pas les sc\xE8nes du r\xE9cit.</p>" + state.screens.map((screen) => "<article><h2>" + esc(screen.title) + "</h2><p>" + esc(KINDS[screen.kind] + " \xB7 " + FORMATS[screen.format]) + "</p>" + screenMarkup(project2, screen) + '<h3>Mes d\xE9cisions</h3><p class="notes">' + esc(screen.notes || "Notes \xE0 compl\xE9ter.") + "</p></article>").join("") + "</main></html>";
        }
        async function pngBytes(project2, screen) {
          const drawing = layout(project2, screen), scale = 2;
          const canvas = document.createElement("canvas");
          canvas.width = drawing.width * scale;
          canvas.height = drawing.height * scale;
          const context = canvas.getContext("2d");
          if (!context) throw Error("Ce navigateur ne permet pas de cr\xE9er une image. Utilise l\u2019export SVG.");
          context.scale(scale, scale);
          context.fillStyle = "#eef3f8";
          context.fillRect(0, 0, drawing.width, drawing.height);
          context.fillStyle = "#18334a";
          context.font = 'bold 18px "Segoe UI", Arial';
          context.fillText(excerpt(drawing.data.title, 70), 20, 30);
          context.fillStyle = "#4c6579";
          context.font = '13px "Segoe UI", Arial';
          context.fillText(KINDS[screen.kind] + " \xB7 " + FORMATS[screen.format] + " \xB7 " + drawing.width + " px", 20, 55);
          let image = null;
          if (drawing.data.image) {
            image = new Image();
            image.src = drawing.data.image.src;
            await image.decode();
          }
          for (const entry of drawing.entries) {
            const { key, x: x2, y, w, h, fontSize, lineHeight, lines } = entry;
            context.fillStyle = "white";
            context.fillRect(x2, y, w, h);
            context.strokeStyle = "#9ab1c5";
            context.strokeRect(x2, y, w, h);
            context.fillStyle = "#4c6579";
            context.font = '12px "Segoe UI", Arial';
            context.fillText(LABELS[key], x2 + 14, y + 23);
            if (key === "media") {
              const px = x2 + 14, py = y + 36, pw = w - 28, ph = 160;
              context.fillStyle = "#e5eef6";
              context.fillRect(px, py, pw, ph);
              if (image) {
                const crop = Math.max(pw / image.naturalWidth, ph / image.naturalHeight);
                const iw = pw / crop, ih = ph / crop;
                context.drawImage(image, (image.naturalWidth - iw) / 2, (image.naturalHeight - ih) / 2, iw, ih, px, py, pw, ph);
              }
              context.fillStyle = "#4c6579";
              context.font = '13px "Segoe UI", Arial';
              lines.slice(0, 4).forEach((line, i2) => context.fillText(line, px, y + 220 + i2 * 20));
            } else {
              context.fillStyle = "#18334a";
              context.font = (key === "titre" ? "bold " : "") + fontSize + 'px "Segoe UI", Arial';
              lines.forEach((line, i2) => context.fillText(line, x2 + 14, y + 52 + i2 * lineHeight));
            }
          }
          const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
          if (!blob) throw Error("L\u2019image n\u2019a pas pu \xEAtre cr\xE9\xE9e. Essaie l\u2019export SVG.");
          return new Uint8Array(await blob.arrayBuffer());
        }
        function fileName(project2, screen, extension) {
          const slug2 = String(project2.name || "mon-projet").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70) || "mon-projet";
          return slug2 + "-maquette-" + screen.id + "." + extension;
        }
        async function deliver(options, file) {
          if (options.onExport) return options.onExport(file);
          const blob = new Blob([file.bytes], { type: file.mime }), url = URL.createObjectURL(blob), link = document.createElement("a");
          link.href = url;
          link.download = file.name;
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 3e4);
          return file.name;
        }
        function render(options) {
          const { project: project2, container } = options;
          if (!project2 || !container) throw Error("Choisis un dossier pour cr\xE9er tes maquettes.");
          const wasEmpty = project2.mockups === void 0, owner = String(++renderSerial);
          container.dataset.mockupStudioOwner = owner;
          const isCurrent = () => container.dataset.mockupStudioOwner === owner && !!container.querySelector(".mockup-studio");
          let state = normalize(project2), selected = "recit", dragging = null;
          function save() {
            project2.mockups = clone(state);
            options.onChange?.();
          }
          function active() {
            return state.screens.find((screen) => screen.id === state.active);
          }
          function status(message, error = false) {
            const output = container.querySelector("#mockupStatus");
            if (output) {
              output.textContent = message;
              output.classList.toggle("errors", error);
            }
          }
          function updatePreview() {
            container.querySelector("#mockupPreview").innerHTML = screenMarkup(project2, active());
          }
          function draw() {
            const screen = active(), projection = projectScreen(project2, screen);
            container.innerHTML = '<div class="mockup-studio"><span class="pill">Pr\xE9parer les \xE9crans de ton aventure</span><h1>Compose l\u2019\xE9cran avant de le coder.</h1><p class="lead">Place ton r\xE9cit, tes images et les actions dans l\u2019ordre o\xF9 le joueur en a besoin. Tout se pr\xE9pare ici et reste dans ton dossier.</p><details class="mockup-definition"><summary><span>D48</span> \xB7 Qu\u2019est-ce qu\u2019une maquette ?</summary><p>Une maquette est un dessin d\u2019\xE9cran. Elle aide \xE0 organiser les titres, le r\xE9cit, les images et les actions avant de programmer leur fonctionnement.</p><p><strong>Q48.</strong> Quelle information et quelle action le joueur doit-il trouver en premier sur cet \xE9cran ?</p></details><ol class="mockup-route"><li>Choisis un \xE9cran.</li><li>Agence ses zones.</li><li>Explique puis emporte tes d\xE9cisions.</li></ol><div class="mockup-screen-tools"><div role="group" aria-label="\xC9cran \xE0 pr\xE9parer">' + Object.keys(KINDS).map((kind) => '<button type="button" data-mock-kind="' + kind + '" aria-pressed="' + (screen.kind === kind) + '" class="' + (screen.kind === kind ? "active" : "") + '">' + KINDS[kind] + "</button>").join("") + '</div><label>Format<select id="mockFormat"><option value="mobile" ' + (screen.format === "mobile" ? "selected" : "") + '>T\xE9l\xE9phone \xB7 360 pixels</option><option value="wide" ' + (screen.format === "wide" ? "selected" : "") + '>Ordinateur \xB7 960 pixels</option></select></label></div><div class="mockup-workspace"><section class="mockup-controls panel" aria-label="R\xE9glages de ma maquette"><h2>1. Choisir et agencer</h2><label>Nom de cette maquette<input id="mockTitle" maxlength="160" value="' + esc(screen.title) + '"></label><p class="field-help">Ce nom sert \xE0 retrouver ton dessin. Il ne change pas le titre de ton histoire.</p><label>Sc\xE8ne dont je reprends le contenu<select id="mockScene">' + (project2.scenes || []).map((scene) => '<option value="' + esc(scene.id) + '" ' + (scene.id === projection.sceneId ? "selected" : "") + ">" + esc(scene.id + " \u2014 " + scene.title) + "</option>").join("") + '</select></label><p class="field-help">Les textes viennent de ton projet. Tu peux essayer une autre disposition sans changer le r\xE9cit.</p><h3>Mes zones, dans l\u2019ordre de lecture</h3><p class="field-help">Glisse une zone ou utilise Monter et Descendre. Sur une zone s\xE9lectionn\xE9e, Alt + \u2191 / \u2193 fonctionne aussi.</p><ol id="mockupZones" class="mockup-zones">' + screen.order.map((key, index) => '<li draggable="true" data-mock-zone="' + key + '" class="' + (key === selected ? "selected" : "") + '"><button type="button" class="mockup-zone-select" draggable="true" data-mock-edit="' + key + '" aria-pressed="' + (key === selected) + '"><span aria-hidden="true">\u283F</span> ' + LABELS[key] + '</button><div class="mockup-move"><button type="button" data-mock-up="' + key + '" aria-label="Monter ' + LABELS[key] + '" ' + (index === 0 ? "disabled" : "") + '>\u2191</button><button type="button" data-mock-down="' + key + '" aria-label="Descendre ' + LABELS[key] + '" ' + (index === screen.order.length - 1 ? "disabled" : "") + ">\u2193</button></div></li>").join("") + '</ol><div id="mockupBlockEditor"></div></section><section class="mockup-preview-area" aria-label="Pr\xE9visualisation de ma maquette"><div class="mockup-preview-head"><h2>2. Lire comme le joueur</h2><p>Un dessin pour pr\xE9parer la disposition. Les boutons du jeu seront programm\xE9s dans le studio.</p></div><div class="mockup-preview-scroll"><div id="mockupPreview">' + screenMarkup(project2, screen) + '</div></div></section></div><section class="panel mockup-conclusion"><h2>3. Garder mes d\xE9cisions</h2><label>Mes d\xE9cisions et mes sources d\u2019images<textarea id="mockupNotes" rows="3" maxlength="10000" placeholder="Pourquoi cet ordre ? Que verra le joueur en premier ? Si tu ajoutes une image : auteur, source et licence.">' + esc(screen.notes) + '</textarea></label><div class="toolbar"><button type="button" class="primary" id="mockupPNG">Exporter cette maquette en PNG</button><button type="button" id="mockupSVG">Exporter en SVG</button><button type="button" id="mockupHTML">Exporter mes six \xE9crans en HTML</button><button type="button" id="mockBrief">D\xE9crire mes \xE9crans dans le cahier</button></div><p class="field-help">Tes six variantes sont enregistr\xE9es avec le dossier et le ZIP complet. Les exports sont utiles pour montrer tes \xE9crans dans une remise Teams.</p><p id="mockupStatus" role="status" aria-live="polite"></p></section></div>';
            installEvents();
            drawEditor();
          }
          function drawEditor() {
            const screen = active(), data = projectScreen(project2, screen), editor = container.querySelector("#mockupBlockEditor");
            if (selected === "media") {
              editor.innerHTML = '<h3>Image et ambiance</h3><p class="field-help">Choisis une image utile au r\xE9cit. PNG, JPEG ou WebP, au maximum 4 Mo.</p><label>Ajouter une image<input type="file" id="mockupImage" accept="image/png,image/jpeg,image/webp"></label><button type="button" id="mockupUseNotebook">Utiliser l\u2019image du carnet</button><label>Description de l\u2019image<input id="mockupImageAlt" maxlength="1000" value="' + esc(data.image?.alt || "") + '" placeholder="Ce que cette image apporte au joueur"></label>';
              editor.querySelector("#mockupUseNotebook").onclick = () => {
                const image = firstImage(project2);
                if (!image) {
                  status("Ajoute d\u2019abord une image PNG, JPEG ou WebP dans ton carnet, ou importe-la ici.");
                  return;
                }
                screen.image = image;
                save();
                drawEditor();
                updatePreview();
                status("L\u2019image du carnet est reprise dans cette maquette.");
              };
              editor.querySelector("#mockupImageAlt").oninput = (event) => {
                if (!screen.image && data.image) screen.image = clone(data.image);
                if (!screen.image) {
                  status("Choisis d\u2019abord une image.");
                  return;
                }
                screen.image.alt = event.target.value;
                save();
                updatePreview();
              };
              editor.querySelector("#mockupImage").onchange = async (event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > MAX_IMAGE_BYTES) {
                  status("Choisis une image PNG, JPEG ou WebP de moins de 4 Mo.", true);
                  event.target.value = "";
                  return;
                }
                try {
                  const src = await new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result);
                    reader.onerror = () => reject(Error("Cette image ne peut pas \xEAtre lue."));
                    reader.readAsDataURL(file);
                  });
                  if (!safeImage(src)) throw Error("Cette image ne peut pas \xEAtre incorpor\xE9e.");
                  const image = new Image();
                  image.src = src;
                  await image.decode();
                  if (!isCurrent()) return;
                  screen.image = { src, alt: "" };
                  save();
                  drawEditor();
                  updatePreview();
                  status("Image ajout\xE9e. D\xE9cris-la puis indique sa source dans tes notes.");
                } catch (error) {
                  if (isCurrent()) status(error.message || "Cette image ne peut pas \xEAtre ouverte.", true);
                }
              };
            } else {
              editor.innerHTML = "<h3>Essayer le texte de cette zone</h3><label>" + esc(LABELS[selected]) + '<textarea id="mockupText" rows="5" maxlength="4000">' + esc(excerpt(data.text[selected] || "", 4e3)) + '</textarea></label><p class="field-help">Cet essai appartient \xE0 la maquette. Le texte du sc\xE9nario reste intact. Pour les actions, \xE9cris une action par ligne.</p><button type="button" id="mockupResetText" ' + (!own(screen.texts, selected) ? "disabled" : "") + ">Reprendre le texte du projet</button>";
              editor.querySelector("#mockupText").oninput = (event) => {
                screen.texts[selected] = event.target.value;
                save();
                updatePreview();
                editor.querySelector("#mockupResetText").disabled = false;
              };
              editor.querySelector("#mockupResetText").onclick = () => {
                delete screen.texts[selected];
                save();
                drawEditor();
                updatePreview();
                status("Le texte du projet est \xE0 nouveau affich\xE9.");
              };
            }
          }
          function selectVariant(kind, format) {
            state.active = kind + "-" + format;
            save();
            draw();
            container.querySelector('[data-mock-kind="' + kind + '"]').focus({ preventScroll: true });
          }
          function reorder(key, destination) {
            const screen = active();
            screen.order = moveBlock(screen.order, key, destination);
            selected = key;
            save();
            draw();
            container.querySelector('[data-mock-edit="' + key + '"]').focus({ preventScroll: true });
            status(LABELS[key] + " d\xE9plac\xE9.");
          }
          function installEvents() {
            for (const button of container.querySelectorAll("[data-mock-kind]")) button.onclick = () => selectVariant(button.dataset.mockKind, active().format);
            container.querySelector("#mockFormat").onchange = (event) => selectVariant(active().kind, event.target.value);
            container.querySelector("#mockTitle").oninput = (event) => {
              active().title = event.target.value;
              save();
            };
            container.querySelector("#mockScene").onchange = (event) => {
              active().sceneId = event.target.value;
              save();
              drawEditor();
              updatePreview();
            };
            container.querySelector("#mockupNotes").oninput = (event) => {
              active().notes = event.target.value;
              save();
            };
            for (const button of container.querySelectorAll("[data-mock-edit]")) {
              button.onclick = () => {
                selected = button.dataset.mockEdit;
                for (const row of container.querySelectorAll("[data-mock-zone]")) {
                  row.classList.toggle("selected", row.dataset.mockZone === selected);
                  row.querySelector("[data-mock-edit]").setAttribute("aria-pressed", String(row.dataset.mockZone === selected));
                }
                drawEditor();
              };
              button.onkeydown = (event) => {
                if (event.altKey && ["ArrowUp", "ArrowDown"].includes(event.key)) {
                  event.preventDefault();
                  const key = button.dataset.mockEdit;
                  reorder(key, active().order.indexOf(key) + (event.key === "ArrowUp" ? -1 : 1));
                }
              };
            }
            for (const button of container.querySelectorAll("[data-mock-up]")) button.onclick = () => reorder(button.dataset.mockUp, active().order.indexOf(button.dataset.mockUp) - 1);
            for (const button of container.querySelectorAll("[data-mock-down]")) button.onclick = () => reorder(button.dataset.mockDown, active().order.indexOf(button.dataset.mockDown) + 1);
            for (const row of container.querySelectorAll("[data-mock-zone]")) {
              row.ondragstart = (event) => {
                dragging = row.dataset.mockZone;
                event.dataTransfer?.setData("text/plain", dragging);
                if (event.dataTransfer) event.dataTransfer.effectAllowed = "move";
              };
              row.ondragover = (event) => {
                if (!dragging) return;
                event.preventDefault();
                row.classList.add("drop-target");
              };
              row.ondragleave = () => row.classList.remove("drop-target");
              row.ondrop = (event) => {
                if (!dragging) return;
                event.preventDefault();
                const key = dragging;
                dragging = null;
                reorder(key, active().order.indexOf(row.dataset.mockZone));
              };
              row.ondragend = () => {
                dragging = null;
                for (const zone of container.querySelectorAll(".drop-target")) zone.classList.remove("drop-target");
              };
            }
            container.querySelector("#mockBrief").onclick = () => {
              save();
              options.onBrief?.();
            };
            const exportButton = (id, build) => {
              container.querySelector(id).onclick = async (event) => {
                const button = event.currentTarget;
                button.disabled = true;
                save();
                status("Je pr\xE9pare ton export\u2026");
                try {
                  const file = await build();
                  const result = await deliver(options, file);
                  if (isCurrent()) status(result === null || result === false ? "Export annul\xE9. Ton travail reste enregistr\xE9." : "Export cr\xE9\xE9 : " + file.name);
                } catch (error) {
                  if (isCurrent()) status(error.message || "L\u2019export n\u2019a pas pu \xEAtre cr\xE9\xE9. Ton travail reste enregistr\xE9.", true);
                } finally {
                  button.disabled = false;
                }
              };
            };
            exportButton("#mockupPNG", async () => ({ name: fileName(project2, active(), "png"), mime: "image/png", bytes: await pngBytes(project2, active()) }));
            exportButton("#mockupSVG", async () => ({ name: fileName(project2, active(), "svg"), mime: "image/svg+xml", bytes: new TextEncoder().encode(exportSvg(project2, active())) }));
            exportButton("#mockupHTML", async () => ({ name: fileName(project2, { id: "tous-les-ecrans" }, "html"), mime: "text/html", bytes: new TextEncoder().encode(exportHTML(project2)) }));
          }
          project2.mockups = clone(state);
          draw();
          if (wasEmpty) options.onChange?.();
          return { getState: () => clone(state), exportPng: () => pngBytes(project2, active()), exportSvg: () => exportSvg(project2, active()), destroy: () => {
            if (container.dataset.mockupStudioOwner === owner) {
              container.innerHTML = "";
              delete container.dataset.mockupStudioOwner;
            }
          } };
        }
        return { BLOCKS, KINDS, FORMATS, LABELS, MAX_IMAGE_BYTES, create, validate, normalize, moveBlock, projectScreen, exportSvg, exportHTML, layout, fileName, pngBytes, render };
      });
    }
  });

  // Sources/rich-content.js
  var require_rich_content = __commonJS({
    "Sources/rich-content.js"(exports, module) {
      init_buffer_inject();
      (function(root, factory) {
        const api2 = factory();
        if (typeof module === "object") module.exports = api2;
        else root.RichContent = api2;
      })(typeof globalThis !== "undefined" ? globalThis : exports, function() {
        const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
        const nodes = /* @__PURE__ */ new Set(["doc", "paragraph", "heading", "text", "bulletList", "orderedList", "listItem", "blockquote", "codeBlock", "hardBreak", "horizontalRule", "image"]);
        const marks = /* @__PURE__ */ new Set(["bold", "italic", "underline", "strike", "code", "highlight", "annotation"]);
        function validate(notebook) {
          if (!notebook || typeof notebook !== "object" || !notebook.doc || typeof notebook.notes !== "string" || notebook.notes.length > 1e5 || JSON.stringify(notebook).length > 1e7) throw Error("Carnet de cr\xE9ation invalide ou trop volumineux.");
          let count = 0;
          function walk(n, depth) {
            if (++count > 2e4 || depth > 40 || !n || !nodes.has(n.type)) throw Error("Structure du carnet invalide.");
            if (n.type === "text" && typeof n.text !== "string") throw Error("Texte invalide.");
            for (const mark of n.marks || []) if (!marks.has(mark.type)) throw Error("Mise en forme inconnue.");
            if (n.content) {
              if (!Array.isArray(n.content)) throw Error("Contenu invalide.");
              n.content.forEach((c) => walk(c, depth + 1));
            }
            if (n.type === "image" && (!n.attrs || typeof n.attrs.src !== "string" || !/^data:image\/(png|jpeg|webp|gif);base64,[a-zA-Z0-9+/=]+$/.test(n.attrs.src))) throw Error("Les images du carnet doivent \xEAtre incorpor\xE9es dans le document.");
          }
          walk(notebook.doc, 0);
          return notebook;
        }
        function html(doc) {
          function node(n) {
            let body = (n.content || []).map(node).join("");
            if (n.type === "text") {
              body = esc(n.text);
              for (const m of n.marks || []) {
                const tags = { bold: "strong", italic: "em", underline: "u", strike: "s", code: "code" };
                if (tags[m.type]) body = "<" + tags[m.type] + ">" + body + "</" + tags[m.type] + ">";
                else if (m.type === "highlight") body = "<mark>" + body + "</mark>";
                else if (m.type === "annotation") body = '<span class="annotation" title="' + esc(m.attrs?.note || "") + '">' + body + "</span>";
              }
              return body;
            }
            if (n.type === "doc") return body;
            if (n.type === "image") {
              const src = n.attrs?.src || "";
              if (!/^data:image\/(png|jpeg|webp|gif);base64,[a-zA-Z0-9+/=]+$/.test(src)) return "";
              return '<figure><img src="' + src + '" alt="' + esc(n.attrs.alt || "Illustration du r\xE9cit") + '" style="max-width:100%;width:' + (["50%", "75%", "100%"].includes(n.attrs.width) ? n.attrs.width : "100%") + '"><figcaption>' + esc(n.attrs.alt || "") + "</figcaption></figure>";
            }
            if (n.type === "hardBreak") return "<br>";
            if (n.type === "horizontalRule") return "<hr>";
            const tag = { paragraph: "p", heading: "h" + Math.max(1, Math.min(3, Number(n.attrs?.level) || 2)), bulletList: "ul", orderedList: "ol", listItem: "li", blockquote: "blockquote", codeBlock: "pre" }[n.type] || "div";
            const align = ["left", "center", "right", "justify"].includes(n.attrs?.textAlign) ? n.attrs.textAlign : "left";
            return "<" + tag + ' style="text-align:' + align + '">' + body + "</" + tag + ">";
          }
          return node(doc);
        }
        function annotations(doc) {
          const result = [];
          function walk(n) {
            for (const m of n.marks || []) if (m.type === "annotation") result.push({ passage: n.text || "", note: m.attrs?.note || "" });
            (n.content || []).forEach(walk);
          }
          walk(doc);
          return result;
        }
        return { validate, html, annotations };
      });
    }
  });

  // Sources/domain.js
  var require_domain = __commonJS({
    "Sources/domain.js"(exports, module) {
      init_buffer_inject();
      (function(root, factory) {
        const api2 = factory();
        if (typeof module === "object") module.exports = api2;
        else root.Heros = api2;
      })(typeof globalThis !== "undefined" ? globalThis : exports, function() {
        "use strict";
        const fields = [
          ["identite", "Qui r\xE9alise ce projet ?", "Pr\xE9nom, nom, classe et titre provisoire."],
          ["pitch", "Quelle aventure proposes-tu ?", "En trois phrases : qui joue, quel objectif, quel danger ? Exemple : une apprentie gardienne doit rallumer un phare avant la temp\xEAte."],
          ["public", "\xC0 qui s\u2019adresse ton jeu ?", "\xC2ge, appareil et besoins de lecture. \xC9vite \xAB tout le monde \xBB."],
          ["univers", "O\xF9 et quand se d\xE9roule le r\xE9cit ?", "Lieu, \xE9poque, ambiance et r\xE8gles du monde. Qu\u2019est-ce qui est possible ou impossible ?"],
          ["actants", "Qui veut quoi, avec quelle aide et quel obstacle ?", "Sujet (h\xE9ros), objet (but), destinateur (ce qui lance la qu\xEAte), destinataire (b\xE9n\xE9ficiaire), adjuvants et opposants. Ce sch\xE9ma actanciel d\xE9crit les r\xF4les ; le logigramme d\xE9crit les chemins."],
          ["scenario", "Quel est le sc\xE9nario complet ?", "Situation initiale \u2192 \xE9v\xE9nement perturbateur \u2192 p\xE9rip\xE9ties \u2192 r\xE9solution \u2192 situation finale. \xC9cris ce que le joueur lit, puis indique les d\xE9cisions."],
          ["arcs", "Quels arcs narratifs vas-tu d\xE9velopper ?", "Pour chaque arc : situation de d\xE9part, tension, d\xE9cision d\xE9terminante, changement du personnage et r\xE9solution. Pr\xE9cise les sc\xE8nes concern\xE9es."],
          ["consequences", "Quelles d\xE9cisions changent r\xE9ellement la partie ?", "Tableau en texte : sc\xE8ne | choix | effet imm\xE9diat | cons\xE9quence diff\xE9r\xE9e | destination. Deux boutons qui m\xE8nent exactement au m\xEAme r\xE9sultat ne cr\xE9ent pas deux branches."],
          ["fins", "Quelles fins pourra-t-on atteindre ?", "Au moins deux issues distinctes pour le projet propos\xE9. D\xE9cris leurs conditions et les d\xE9cisions qui les pr\xE9parent. Ce minimum p\xE9dagogique est propos\xE9 ici, pas repris d\u2019un ancien bar\xE8me."],
          ["mecaniques", "Comment joue-t-on ?", "Cliquer, lire, r\xE9cup\xE9rer une cl\xE9, g\xE9rer la confiance\u2026 D\xE9cris les r\xE8gles, les limites et les messages en cas d\u2019action impossible."],
          ["exigences", "Comment prouveras-tu que le jeu fonctionne ?", "\xC9cris des exigences v\xE9rifiables. Exemple F01 : apr\xE8s Sauvegarder, fermer puis rouvrir le jeu r\xE9tablit la sc\xE8ne et l\u2019inventaire. Pour chacune : priorit\xE9, test et r\xE9sultat attendu."],
          ["maquettes", "Comment seront organis\xE9s les \xE9crans ?", "Pr\xE9pare accueil, sc\xE8ne et fin, sur mobile puis ordinateur, dans Mes \xE9crans & maquettes. Place titre, texte, image, choix et inventaire puis exporte tes \xE9crans. Tu peux aussi dessiner sur papier si tu le souhaites."],
          ["responsive", "Comment t\u2019adaptes-tu aux \xE9crans ?", "Pr\xE9vois 360, 768 et 1280 pixels, texte agrandi, boutons au clavier et images souples. D\xE9cris ce qui se r\xE9organise."],
          ["donnees", "Que faut-il conserver ?", "S\xE9pare histoire immuable (sc\xE8nes/choix) et partie du joueur (sc\xE8ne, objets, score). Donne nom, type, exemple, valeur initiale et r\xE8gles de validation de chaque donn\xE9e."],
          ["technique", "Quels fichiers et outils utilises-tu ?", "HTML : structure ; CSS : pr\xE9sentation ; JavaScript : interactions ; PHP : serveur ; JSON : donn\xE9es. SQL : prolongement facultatif. Arborescence, version de PHP et m\xE9thode de lancement."],
          ["ressources", "D\u2019o\xF9 viennent les m\xE9dias ?", "Pour chaque image, son ou police : auteur, lien, licence, modifications et cr\xE9dit. Pr\xE9vois un remplacement si la licence est inconnue."],
          ["planning", "Quels sont tes jalons ?", "Pour chaque \xE9tape : date pr\xE9vue, livrable et preuve. Garde du temps pour tester. L\u2019enseignant fixe les dates officielles."],
          ["risques", "Que feras-tu si cela bloque ?", "Risque, cons\xE9quence, solution de repli. Exemple : abandonner un mini-jeu facultatif pour terminer les branches obligatoires."],
          ["tests", "Quel est ton plan de test ?", "D\xE9part \u2192 actions \u2192 r\xE9sultat attendu \u2192 r\xE9sultat obtenu \u2192 correction. Inclure toutes les fins, reprise, red\xE9marrage, saisies invalides et petits \xE9crans."],
          ["remise", "Que remettras-tu ?", "Archive ZIP du code et des m\xE9dias autoris\xE9s, cahier des charges, logigramme, notice de lancement, tests et vid\xE9o montrant code et gameplay. V\xE9rifie l\u2019archive apr\xE8s extraction dans un autre dossier."]
        ];
        function blank(name = "Mon projet") {
          return { format: "atelier-heros", version: 1, name, arcs: [], fields: Object.fromEntries(fields.map(([k]) => [k, ""])), scenes: [{ id: "S1", type: "debut", title: "Le d\xE9part", text: "", x: 60, y: 70, choices: [] }], lessons: {}, code: {}, checks: {}, updated: (/* @__PURE__ */ new Date()).toISOString() };
        }
        function validate(p) {
          if (!p || p.format !== "atelier-heros" || p.version !== 1 || typeof p.name !== "string" || !p.name.trim() || p.name.length > 120) throw Error("Ce fichier n\u2019est pas un projet Atelier H\xE9ros version 1 valide.");
          if (!p.fields || Array.isArray(p.fields) || typeof p.fields !== "object") throw Error("Rubriques manquantes.");
          for (const [k] of fields) if (typeof p.fields[k] !== "string" || p.fields[k].length > 1e5) throw Error("Rubrique invalide : " + k);
          if (!Array.isArray(p.scenes) || !p.scenes.length || p.scenes.length > 200) throw Error("Le projet doit contenir de 1 \xE0 200 sc\xE8nes.");
          let ids = /* @__PURE__ */ new Set();
          for (const s of p.scenes) {
            if (!s || typeof s.id !== "string" || !/^[A-Za-z][A-Za-z0-9_-]{0,24}$/.test(s.id) || ids.has(s.id)) throw Error("Identifiant de sc\xE8ne invalide ou en double.");
            ids.add(s.id);
            if (!["debut", "scene", "decision", "fin"].includes(s.type) || typeof s.title !== "string" || s.title.length > 160 || typeof s.text !== "string" || s.text.length > 1e5 || !Number.isFinite(s.x) || !Number.isFinite(s.y) || s.x < 0 || s.y < 0 || s.x > 1e4 || s.y > 1e4 || !Array.isArray(s.choices) || s.choices.length > 20) throw Error("Sc\xE8ne invalide.");
            for (const c of s.choices) {
              if (!c || typeof c.label !== "string" || typeof c.target !== "string" || typeof c.effect !== "string" || c.label.length > 1e3 || c.target.length > 25 || c.effect.length > 2e3) throw Error("Choix invalide.");
              for (const rule of ["ajout", "besoin"]) if (c[rule] !== void 0 && (typeof c[rule] !== "string" || c[rule].length > 120)) throw Error("Objet invalide dans un choix.");
            }
          }
          for (const k of ["lessons", "code", "checks"]) if (!p[k] || Array.isArray(p[k]) || typeof p[k] !== "object") throw Error("Progression invalide.");
          for (const v of Object.values(p.lessons)) if (!v || typeof v !== "object" || typeof v.note !== "string" || typeof v.done !== "boolean") throw Error("Le\xE7on invalide.");
          for (const v of Object.values(p.code)) if (typeof v !== "string" || v.length > 1e5) throw Error("Code invalide.");
          if (p.learning !== void 0) {
            if (!p.learning || typeof p.learning !== "object" || Array.isArray(p.learning) || Object.entries(p.learning).some(([k, v]) => !["html", "css", "js", "json", "php", "sql"].includes(k) || !v || typeof v.note !== "string" || v.note.length > 1e5 || typeof v.done !== "boolean")) throw Error("Preuves des apprentissages invalides.");
          }
          if (p.sceneIllustrations !== void 0) {
            const I = typeof module === "object" ? require_story_data() : globalThis.StoryData;
            I.validateIllustrations(p.sceneIllustrations);
          }
          if (p.briefHistory !== void 0) {
            const L = typeof module === "object" ? require_brief_life() : globalThis.BriefLife;
            L.validate(p.briefHistory);
          }
          if (p.mockups !== void 0) {
            const M = typeof module === "object" ? require_mockup_studio() : globalThis.MockupStudio;
            M.validate(p.mockups);
          }
          if (p.notebook !== void 0) {
            const R = typeof module === "object" ? require_rich_content() : globalThis.RichContent;
            R.validate(p.notebook);
          }
          if (p.workshops !== void 0) {
            if (!p.workshops || typeof p.workshops !== "object" || Array.isArray(p.workshops) || Object.keys(p.workshops).length > 100) throw Error("Ateliers invalides.");
            for (const [key, w] of Object.entries(p.workshops)) {
              if (!/^W[0-9]{2,3}$/.test(key) || !w || typeof w.note !== "string" || w.note.length > 1e5 || !w.checks || typeof w.checks !== "object" || Array.isArray(w.checks) || Object.values(w.checks).some((v) => typeof v !== "boolean")) throw Error("Atelier invalide.");
            }
          }
          if (p.arcs !== void 0) {
            if (!Array.isArray(p.arcs) || p.arcs.length > 50) throw Error("Liste d\u2019arcs invalide.");
            for (const a of p.arcs) for (const k of ["titre", "personnage", "depart", "tension", "decision", "resolution", "scenes"]) if (!a || typeof a[k] !== "string" || a[k].length > 1e5) throw Error("Arc narratif invalide.");
          }
          for (const v of Object.values(p.checks)) if (typeof v !== "boolean") throw Error("Test invalide.");
          return JSON.parse(JSON.stringify(p));
        }
        function audit(scenes) {
          const issues = [];
          const starts = scenes.filter((s) => s.type === "debut");
          if (starts.length !== 1) issues.push("Pr\xE9vois exactement un d\xE9but.");
          const map = new Map(scenes.map((s) => [s.id, s]));
          for (const s of scenes) {
            if (!s.text.trim()) issues.push(s.id + " : \xE9cris le texte de la sc\xE8ne.");
            if (s.type === "fin" && s.choices.length) issues.push(s.id + " : une fin ne doit pas avoir de sortie.");
            if (s.type !== "fin" && !s.choices.length) issues.push(s.id + " : ajoute une sortie ou indique une fin.");
            if (s.type === "decision" && s.choices.length < 2) issues.push(s.id + " : une d\xE9cision propose au moins deux choix.");
            for (const c of s.choices) {
              if (!c.label.trim()) issues.push(s.id + " : nomme le choix.");
              if (!map.has(c.target)) issues.push(s.id + " : destination introuvable " + c.target + ".");
            }
          }
          const reached = /* @__PURE__ */ new Set();
          const visit = (id) => {
            if (reached.has(id) || !map.has(id)) return;
            reached.add(id);
            map.get(id).choices.forEach((c) => visit(c.target));
          };
          if (starts.length === 1) visit(starts[0].id);
          for (const s of scenes) if (!reached.has(s.id)) issues.push(s.id + " : sc\xE8ne inaccessible depuis le d\xE9but.");
          const endings = scenes.filter((s) => s.type === "fin");
          if (endings.length < 2) issues.push("Pr\xE9vois au moins deux fins distinctes pour le projet propos\xE9.");
          let canEnd = new Set(endings.map((s) => s.id));
          let changed2 = true;
          while (changed2) {
            changed2 = false;
            for (const s of scenes) if (!canEnd.has(s.id) && s.choices.some((c) => canEnd.has(c.target))) {
              canEnd.add(s.id);
              changed2 = true;
            }
          }
          for (const s of scenes) if (!canEnd.has(s.id)) issues.push(s.id + " : aucun chemin ne m\xE8ne \xE0 une fin (boucle ou impasse).");
          return issues;
        }
        function escape(s) {
          return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
        }
        function exportFilename(p, kind, label) {
          const defaults = { json: "dossier", html: "cahier", svg: "logigramme" };
          if (!Object.hasOwn(defaults, kind)) throw Error("Format d\u2019export inconnu.");
          const purpose = ["dossier", "cahier", "logigramme", "carnet", "diaporama"].includes(label) ? label : defaults[kind];
          const name = p.submission?.titre || p.name || "mon-projet";
          const stem = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90) || "mon-projet";
          return stem + "-" + purpose + "." + kind;
        }
        function importedName(name, names) {
          const used = new Set(names);
          if (!used.has(name)) return name;
          let index = 1, candidate;
          do {
            const suffix = " \u2014 copie import\xE9e" + (index > 1 ? " " + index : "");
            candidate = name.slice(0, 120 - suffix.length).trimEnd() + suffix;
            index++;
          } while (used.has(candidate));
          return candidate;
        }
        function example() {
          const p = blank("Le phare des brumes");
          p.scenes = [{ id: "S1", type: "debut", title: "La temp\xEAte", text: "Le phare est \xE9teint. Tu dois guider les bateaux avant la nuit.", x: 50, y: 60, choices: [{ label: "Explorer la cabane", target: "S2", effect: "Prendre la cl\xE9" }, { label: "Courir au port", target: "F2", effect: "Partir sans rallumer le phare" }] }, { id: "S2", type: "decision", title: "La cl\xE9 du phare", text: "Tu trouves une cl\xE9. Oses-tu monter au phare ?", x: 390, y: 60, choices: [{ label: "Rallumer la lampe", target: "F1", effect: "Les bateaux sont sauv\xE9s" }, { label: "Revenir au port", target: "F2", effect: "La lumi\xE8re reste \xE9teinte" }] }, { id: "F1", type: "fin", title: "Une lumi\xE8re dans la nuit", text: "La lumi\xE8re guide les marins. Le port est sauv\xE9.", x: 740, y: 40, choices: [] }, { id: "F2", type: "fin", title: "Le d\xE9part", text: "Tu pr\xE9viens les habitants, mais les bateaux restent au large.", x: 740, y: 270, choices: [] }];
          return p;
        }
        function resolvedField(p, key) {
          const final = p.fields[key];
          if (typeof final === "string" && final.trim()) return final;
          const draft = p.guidedBrief?.[key];
          return Array.isArray(draft) ? draft.slice(0, 3).filter((v) => typeof v === "string").map((v) => v.slice(0, 3e4).trim()).filter(Boolean).join("\n\n") : "";
        }
        return { fields, blank, validate, audit, escape, example, exportFilename, importedName, resolvedField };
      });
    }
  });

  // Mobile/node_modules/@noble/hashes/esm/utils.js
  function isBytes(a) {
    return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
  }
  function abytes(b, ...lengths) {
    if (!isBytes(b))
      throw new Error("Uint8Array expected");
    if (lengths.length > 0 && !lengths.includes(b.length))
      throw new Error("Uint8Array expected of length " + lengths + ", got length=" + b.length);
  }
  function aexists(instance, checkFinished = true) {
    if (instance.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (checkFinished && instance.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function aoutput(out, instance) {
    abytes(out);
    const min = instance.outputLen;
    if (out.length < min) {
      throw new Error("digestInto() expects output buffer of length at least " + min);
    }
  }
  function clean(...arrays) {
    for (let i2 = 0; i2 < arrays.length; i2++) {
      arrays[i2].fill(0);
    }
  }
  function createView(arr) {
    return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
  }
  function rotr(word, shift) {
    return word << 32 - shift | word >>> shift;
  }
  function utf8ToBytes(str) {
    if (typeof str !== "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(str));
  }
  function toBytes(data) {
    if (typeof data === "string")
      data = utf8ToBytes(data);
    abytes(data);
    return data;
  }
  function createHasher(hashCons) {
    const hashC = (msg) => hashCons().update(toBytes(msg)).digest();
    const tmp = hashCons();
    hashC.outputLen = tmp.outputLen;
    hashC.blockLen = tmp.blockLen;
    hashC.create = () => hashCons();
    return hashC;
  }
  var Hash;
  var init_utils = __esm({
    "Mobile/node_modules/@noble/hashes/esm/utils.js"() {
      init_buffer_inject();
      Hash = class {
      };
    }
  });

  // Mobile/node_modules/@noble/hashes/esm/_md.js
  function setBigUint64(view, byteOffset, value, isLE) {
    if (typeof view.setBigUint64 === "function")
      return view.setBigUint64(byteOffset, value, isLE);
    const _32n = BigInt(32);
    const _u32_max = BigInt(4294967295);
    const wh = Number(value >> _32n & _u32_max);
    const wl = Number(value & _u32_max);
    const h = isLE ? 4 : 0;
    const l = isLE ? 0 : 4;
    view.setUint32(byteOffset + h, wh, isLE);
    view.setUint32(byteOffset + l, wl, isLE);
  }
  function Chi(a, b, c) {
    return a & b ^ ~a & c;
  }
  function Maj(a, b, c) {
    return a & b ^ a & c ^ b & c;
  }
  var HashMD, SHA256_IV;
  var init_md = __esm({
    "Mobile/node_modules/@noble/hashes/esm/_md.js"() {
      init_buffer_inject();
      init_utils();
      HashMD = class extends Hash {
        constructor(blockLen, outputLen, padOffset, isLE) {
          super();
          this.finished = false;
          this.length = 0;
          this.pos = 0;
          this.destroyed = false;
          this.blockLen = blockLen;
          this.outputLen = outputLen;
          this.padOffset = padOffset;
          this.isLE = isLE;
          this.buffer = new Uint8Array(blockLen);
          this.view = createView(this.buffer);
        }
        update(data) {
          aexists(this);
          data = toBytes(data);
          abytes(data);
          const { view, buffer, blockLen } = this;
          const len = data.length;
          for (let pos = 0; pos < len; ) {
            const take = Math.min(blockLen - this.pos, len - pos);
            if (take === blockLen) {
              const dataView = createView(data);
              for (; blockLen <= len - pos; pos += blockLen)
                this.process(dataView, pos);
              continue;
            }
            buffer.set(data.subarray(pos, pos + take), this.pos);
            this.pos += take;
            pos += take;
            if (this.pos === blockLen) {
              this.process(view, 0);
              this.pos = 0;
            }
          }
          this.length += data.length;
          this.roundClean();
          return this;
        }
        digestInto(out) {
          aexists(this);
          aoutput(out, this);
          this.finished = true;
          const { buffer, view, blockLen, isLE } = this;
          let { pos } = this;
          buffer[pos++] = 128;
          clean(this.buffer.subarray(pos));
          if (this.padOffset > blockLen - pos) {
            this.process(view, 0);
            pos = 0;
          }
          for (let i2 = pos; i2 < blockLen; i2++)
            buffer[i2] = 0;
          setBigUint64(view, blockLen - 8, BigInt(this.length * 8), isLE);
          this.process(view, 0);
          const oview = createView(out);
          const len = this.outputLen;
          if (len % 4)
            throw new Error("_sha2: outputLen should be aligned to 32bit");
          const outLen = len / 4;
          const state = this.get();
          if (outLen > state.length)
            throw new Error("_sha2: outputLen bigger than state");
          for (let i2 = 0; i2 < outLen; i2++)
            oview.setUint32(4 * i2, state[i2], isLE);
        }
        digest() {
          const { buffer, outputLen } = this;
          this.digestInto(buffer);
          const res = buffer.slice(0, outputLen);
          this.destroy();
          return res;
        }
        _cloneInto(to) {
          to || (to = new this.constructor());
          to.set(...this.get());
          const { blockLen, buffer, length, finished, destroyed, pos } = this;
          to.destroyed = destroyed;
          to.finished = finished;
          to.length = length;
          to.pos = pos;
          if (length % blockLen)
            to.buffer.set(buffer);
          return to;
        }
        clone() {
          return this._cloneInto();
        }
      };
      SHA256_IV = /* @__PURE__ */ Uint32Array.from([
        1779033703,
        3144134277,
        1013904242,
        2773480762,
        1359893119,
        2600822924,
        528734635,
        1541459225
      ]);
    }
  });

  // Mobile/node_modules/@noble/hashes/esm/sha2.js
  var SHA256_K, SHA256_W, SHA256, sha256;
  var init_sha2 = __esm({
    "Mobile/node_modules/@noble/hashes/esm/sha2.js"() {
      init_buffer_inject();
      init_md();
      init_utils();
      SHA256_K = /* @__PURE__ */ Uint32Array.from([
        1116352408,
        1899447441,
        3049323471,
        3921009573,
        961987163,
        1508970993,
        2453635748,
        2870763221,
        3624381080,
        310598401,
        607225278,
        1426881987,
        1925078388,
        2162078206,
        2614888103,
        3248222580,
        3835390401,
        4022224774,
        264347078,
        604807628,
        770255983,
        1249150122,
        1555081692,
        1996064986,
        2554220882,
        2821834349,
        2952996808,
        3210313671,
        3336571891,
        3584528711,
        113926993,
        338241895,
        666307205,
        773529912,
        1294757372,
        1396182291,
        1695183700,
        1986661051,
        2177026350,
        2456956037,
        2730485921,
        2820302411,
        3259730800,
        3345764771,
        3516065817,
        3600352804,
        4094571909,
        275423344,
        430227734,
        506948616,
        659060556,
        883997877,
        958139571,
        1322822218,
        1537002063,
        1747873779,
        1955562222,
        2024104815,
        2227730452,
        2361852424,
        2428436474,
        2756734187,
        3204031479,
        3329325298
      ]);
      SHA256_W = /* @__PURE__ */ new Uint32Array(64);
      SHA256 = class extends HashMD {
        constructor(outputLen = 32) {
          super(64, outputLen, 8, false);
          this.A = SHA256_IV[0] | 0;
          this.B = SHA256_IV[1] | 0;
          this.C = SHA256_IV[2] | 0;
          this.D = SHA256_IV[3] | 0;
          this.E = SHA256_IV[4] | 0;
          this.F = SHA256_IV[5] | 0;
          this.G = SHA256_IV[6] | 0;
          this.H = SHA256_IV[7] | 0;
        }
        get() {
          const { A: A2, B, C, D: D3, E: E2, F, G, H } = this;
          return [A2, B, C, D3, E2, F, G, H];
        }
        // prettier-ignore
        set(A2, B, C, D3, E2, F, G, H) {
          this.A = A2 | 0;
          this.B = B | 0;
          this.C = C | 0;
          this.D = D3 | 0;
          this.E = E2 | 0;
          this.F = F | 0;
          this.G = G | 0;
          this.H = H | 0;
        }
        process(view, offset) {
          for (let i2 = 0; i2 < 16; i2++, offset += 4)
            SHA256_W[i2] = view.getUint32(offset, false);
          for (let i2 = 16; i2 < 64; i2++) {
            const W15 = SHA256_W[i2 - 15];
            const W2 = SHA256_W[i2 - 2];
            const s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ W15 >>> 3;
            const s1 = rotr(W2, 17) ^ rotr(W2, 19) ^ W2 >>> 10;
            SHA256_W[i2] = s1 + SHA256_W[i2 - 7] + s0 + SHA256_W[i2 - 16] | 0;
          }
          let { A: A2, B, C, D: D3, E: E2, F, G, H } = this;
          for (let i2 = 0; i2 < 64; i2++) {
            const sigma1 = rotr(E2, 6) ^ rotr(E2, 11) ^ rotr(E2, 25);
            const T1 = H + sigma1 + Chi(E2, F, G) + SHA256_K[i2] + SHA256_W[i2] | 0;
            const sigma0 = rotr(A2, 2) ^ rotr(A2, 13) ^ rotr(A2, 22);
            const T2 = sigma0 + Maj(A2, B, C) | 0;
            H = G;
            G = F;
            F = E2;
            E2 = D3 + T1 | 0;
            D3 = C;
            C = B;
            B = A2;
            A2 = T1 + T2 | 0;
          }
          A2 = A2 + this.A | 0;
          B = B + this.B | 0;
          C = C + this.C | 0;
          D3 = D3 + this.D | 0;
          E2 = E2 + this.E | 0;
          F = F + this.F | 0;
          G = G + this.G | 0;
          H = H + this.H | 0;
          this.set(A2, B, C, D3, E2, F, G, H);
        }
        roundClean() {
          clean(SHA256_W);
        }
        destroy() {
          this.set(0, 0, 0, 0, 0, 0, 0, 0);
          clean(this.buffer);
        }
      };
      sha256 = /* @__PURE__ */ createHasher(() => new SHA256());
    }
  });

  // Mobile/node_modules/@noble/hashes/esm/sha256.js
  var sha2562;
  var init_sha256 = __esm({
    "Mobile/node_modules/@noble/hashes/esm/sha256.js"() {
      init_buffer_inject();
      init_sha2();
      sha2562 = sha256;
    }
  });

  // Mobile/src/crypto-shim.mjs
  var crypto_shim_exports = {};
  __export(crypto_shim_exports, {
    createHash: () => createHash,
    default: () => crypto_shim_default
  });
  function createHash(name) {
    if (name !== "sha256") throw Error("Empreinte inconnue.");
    const hash2 = sha2562.create();
    return { update(value) {
      hash2.update(typeof value === "string" ? new TextEncoder().encode(value) : value);
      return this;
    }, digest(format) {
      const bytes = import_buffer2.Buffer.from(hash2.digest());
      return format === "hex" ? bytes.toString("hex") : bytes;
    } };
  }
  var import_buffer2, crypto_shim_default;
  var init_crypto_shim = __esm({
    "Mobile/src/crypto-shim.mjs"() {
      init_buffer_inject();
      init_sha256();
      import_buffer2 = __toESM(require_buffer(), 1);
      crypto_shim_default = { createHash };
    }
  });

  // Sources/submission.cjs
  var require_submission = __commonJS({
    "Sources/submission.cjs"(exports, module) {
      "use strict";
      init_buffer_inject();
      var D3 = require_domain();
      var crypto2 = (init_crypto_shim(), __toCommonJS(crypto_shim_exports));
      function slug2(s) {
        return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 60);
      }
      function metadata(m) {
        for (const k of ["prenom", "nom", "classe", "titre"]) if (!m || typeof m[k] !== "string" || !m[k].trim() || m[k].length > 100 || !slug2(m[k])) throw Error("Renseigne pr\xE9nom, nom, classe et titre (100 caract\xE8res maximum par champ).");
        return Object.fromEntries(["prenom", "nom", "classe", "titre"].map((k) => [k, m[k].trim()]));
      }
      function missing(p) {
        const result = D3.fields.filter(([k]) => !p.fields[k].trim()).map(([, t]) => "Rubrique \xE0 compl\xE9ter : " + t);
        return result.concat(D3.audit(p.scenes));
      }
      function documentHTML(title, body) {
        return '<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>' + D3.escape(title) + '</title><style>body{font:17px/1.7 system-ui,sans-serif;max-width:1050px;margin:40px auto;padding:20px;color:#202338}h1,h2,h3{line-height:1.3}section{margin:26px 0;padding-top:18px;border-top:1px solid #ccd4e0}p{white-space:pre-wrap}svg{max-width:100%;height:auto}a{color:#3155d9}td,th{border-bottom:1px solid #ccd4e0;padding:12px;text-align:left}table{border-collapse:collapse;width:100%}@media print{nav{display:none}section{break-inside:avoid}}</style></head><body><nav><a href="00-OUVRIR-LA-REMISE.html">Retour au dossier de remise</a></nav><h1>' + D3.escape(title) + "</h1>" + body + "</body></html>";
      }
      function arcsHTML(p) {
        const e = D3.escape, arcs = p.arcs || [];
        if (!arcs.length) return "<p>" + e(p.fields.arcs || "\xC0 compl\xE9ter.") + "</p>";
        const notes = (p.fields.arcs || "").split("Arcs structur\xE9s de mon projet")[0].trim();
        return (notes ? "<h3>Notes personnelles</h3><p>" + e(notes) + "</p>" : "") + "<h3>Arcs structur\xE9s actuels</h3>" + arcs.map((a, i2) => "<article><h3>Arc " + (i2 + 1) + " \u2014 " + e(a.titre || "\xC0 nommer") + "</h3>" + [["personnage", "Personnage ou qu\xEAte"], ["depart", "Situation de d\xE9part"], ["tension", "Tension et obstacles"], ["decision", "D\xE9cision d\xE9terminante"], ["resolution", "R\xE9solution et transformation"], ["scenes", "Sc\xE8nes concern\xE9es"]].map(([k, label]) => "<p><strong>" + label + " :</strong> " + e(a[k] || "\xC0 compl\xE9ter.") + "</p>").join("") + "</article>").join("");
      }
      function crc32(buffer) {
        let crc = 4294967295;
        for (const byte of buffer) {
          crc ^= byte;
          for (let i2 = 0; i2 < 8; i2++) crc = crc >>> 1 ^ (crc & 1 ? 3988292384 : 0);
        }
        return (crc ^ 4294967295) >>> 0;
      }
      function zip(files) {
        const local = [], central = [];
        let offset = 0;
        for (const [name, text] of Object.entries(files)) {
          const filename = import_buffer.Buffer.from(name), data = import_buffer.Buffer.from(text, "utf8"), crc = crc32(data), header = import_buffer.Buffer.alloc(30);
          header.writeUInt32LE(67324752, 0);
          header.writeUInt16LE(20, 4);
          header.writeUInt16LE(2048, 6);
          header.writeUInt32LE(crc, 14);
          header.writeUInt32LE(data.length, 18);
          header.writeUInt32LE(data.length, 22);
          header.writeUInt16LE(filename.length, 26);
          local.push(header, filename, data);
          const c = import_buffer.Buffer.alloc(46);
          c.writeUInt32LE(33639248, 0);
          c.writeUInt16LE(20, 4);
          c.writeUInt16LE(20, 6);
          c.writeUInt16LE(2048, 8);
          c.writeUInt32LE(crc, 16);
          c.writeUInt32LE(data.length, 20);
          c.writeUInt32LE(data.length, 24);
          c.writeUInt16LE(filename.length, 28);
          c.writeUInt32LE(offset, 42);
          central.push(c, filename);
          offset += header.length + filename.length + data.length;
        }
        const centralSize = central.reduce((n, b) => n + b.length, 0), end = import_buffer.Buffer.alloc(22);
        end.writeUInt32LE(101010256, 0);
        end.writeUInt16LE(Object.keys(files).length, 8);
        end.writeUInt16LE(Object.keys(files).length, 10);
        end.writeUInt32LE(centralSize, 12);
        end.writeUInt32LE(offset, 16);
        return import_buffer.Buffer.concat([...local, ...central, end]);
      }
      function build(p, m, svg, options = {}) {
        p = D3.validate(p);
        p.fields = Object.fromEntries(D3.fields.map(([key]) => [key, D3.resolvedField(p, key)]));
        m = metadata(m);
        const issues = missing(p);
        if (issues.length && !options.partial) throw Error("Remise \xE0 compl\xE9ter : " + issues.join(" \xB7 "));
        if (typeof svg !== "string" || !svg.startsWith("<svg") || svg.length > 5e6) throw Error("Logigramme SVG invalide.");
        const e = D3.escape, identity = "<p>" + e(m.prenom + " " + m.nom + " \xB7 " + m.classe) + "<br>" + e(m.titre) + "</p>";
        p.submission = m;
        const files = {};
        const names = ["01-Cahier-des-charges.html", "02-Scenario.html", "03-Arcs-narratifs.html", "04-Logigramme.svg", "05-Dossier-modifiable.json", "06-Recette.html"];
        if (p.notebook) names.push("08-Carnet-de-creation.html");
        if (p.learning) {
          names.push("11-Apprentissages-du-projet.html");
          files["11-Apprentissages-du-projet.html"] = documentHTML("Mes apprentissages dans mon jeu", identity + Object.entries(p.learning).map(([key, v]) => "<section><h2>" + e(key.toUpperCase()) + "</h2><p>" + e(v.note) + "</p><p>" + (v.done ? "Test d\xE9clar\xE9 r\xE9alis\xE9 et expliqu\xE9 par l\u2019\xE9l\xE8ve." : "Travail en cours.") + "</p></section>").join(""));
        }
        if (p.briefHistory?.length || p.deadlines?.length) {
          names.push("10-Suivi-du-cahier.html");
          files["10-Suivi-du-cahier.html"] = documentHTML("Suivi du cahier \u2014 " + m.titre, identity + require_brief_life().html(p));
        }
        if (p.mockups) names.push("09-Maquettes.html");
        files["00-OUVRIR-LA-REMISE.html"] = documentHTML("Remise \u2014 " + m.titre, identity + "<p>Format commun D\xE9clic Web, version 1. Extraire le ZIP avant d\u2019ouvrir ce dossier.</p><ol>" + names.map((n) => '<li><a href="' + n + '">' + n + "</a></li>").join("") + "</ol><p>Le fichier JSON p\xE9dagogique permet de r\xE9importer les r\xE9ponses, sc\xE8nes et essais du cours dans D\xE9clic Web. Les fichiers du studio sont ajout\xE9s au dossier 07-Projet lorsqu\u2019ils existent ; ouvre sa notice pour lancer le site. La vid\xE9o se remet s\xE9par\xE9ment selon le devoir Teams.</p><p>Pour reprendre tout le travail sur un autre poste, utilise \xAB Emporter tout mon projet ZIP \xBB. Pour remettre au professeur, utilise \xAB Pr\xE9parer ma remise ZIP \xBB.</p>");
        files[names[0]] = documentHTML("Cahier des charges \u2014 " + m.titre, identity + D3.fields.map(([k, t]) => "<section><h2>" + e(t) + "</h2>" + (k === "arcs" ? arcsHTML(p) : "<p>" + e(p.fields[k] || "\xC0 compl\xE9ter.") + "</p>") + "</section>").join(""));
        files[names[1]] = documentHTML("Sc\xE9nario \u2014 " + m.titre, identity + "<section><h2>R\xE9cit complet</h2><p>" + e(p.fields.scenario) + "</p></section>" + p.scenes.map((s) => "<section><h2>" + e(s.id + " \u2014 " + s.title) + "</h2><p>" + e(s.text) + "</p><ul>" + s.choices.map((c) => "<li>" + e(c.label) + " \u2192 " + e(c.target) + " \xB7 Effet pr\xE9vu : " + e(c.effect) + "</li>").join("") + "</ul></section>").join(""));
        files[names[2]] = documentHTML("Arcs narratifs \u2014 " + m.titre, identity + "<section><h2>\xC9volutions des personnages et qu\xEAtes</h2>" + arcsHTML(p) + "</section><section><h2>Choix et cons\xE9quences</h2><p>" + e(p.fields.consequences) + "</p></section><section><h2>Fins pr\xE9vues</h2><p>" + e(p.fields.fins) + "</p></section>");
        files[names[3]] = svg;
        files[names[4]] = JSON.stringify(p, null, 2);
        files[names[5]] = documentHTML("Tests et recette \u2014 " + m.titre, identity + "<section><h2>Plan de test et preuves</h2><p>" + e(p.fields.tests) + "</p></section><section><h2>D\xE9clarations de l\u2019\xE9l\xE8ve</h2><p>" + e(JSON.stringify(p.checks, null, 2)) + "</p></section><p>Les cases sont d\xE9claratives. La correction appartient \xE0 l\u2019enseignant.</p>");
        if (p.notebook) {
          const R = require_rich_content();
          files["08-Carnet-de-creation.html"] = documentHTML("Carnet de cr\xE9ation \u2014 " + m.titre, identity + R.html(p.notebook.doc) + "<h2>Notes d\u2019auteur</h2><p>" + e(p.notebook.notes) + "</p><h2>Annotations</h2>" + R.annotations(p.notebook.doc).map((a) => "<p><strong>" + e(a.passage) + "</strong> : " + e(a.note) + "</p>").join(""));
        }
        if (p.mockups) {
          const M = require_mockup_studio();
          files["09-Maquettes.html"] = M.exportHTML(p);
          for (const screen of p.mockups.screens) files["09-Maquettes/" + screen.id + ".svg"] = M.exportSvg(p, screen);
        }
        files["MANIFESTE.json"] = JSON.stringify({ format: "declic-web-remise", version: 1, etape: options.stage || "finale", pointsACompleter: issues, eleve: m, created: (/* @__PURE__ */ new Date()).toISOString(), files: Object.entries(files).map(([name, value]) => ({ name, sha256: crypto2.createHash("sha256").update(value).digest("hex") })) }, null, 2);
        return { filename: [m.prenom, m.nom, m.titre, m.classe, ...options.stage ? [options.stage] : []].map(slug2).join("_") + ".zip", files, buffer: zip(files) };
      }
      module.exports = { slug: slug2, metadata, missing, documentHTML, crc32, zip, build };
    }
  });

  // Mobile/node_modules/fflate/esm/browser.js
  function inflateSync(data, opts) {
    return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
  }
  var u8, u16, i32, fleb, fdeb, clim, freb, _a, fl, revfl, _b, fd, revfd, rev, x, i, hMap, flt, i, i, i, i, fdt, i, flrm, fdrm, max, bits, bits16, shft, slc, ec, err, inflt, et, td, tds;
  var init_browser = __esm({
    "Mobile/node_modules/fflate/esm/browser.js"() {
      init_buffer_inject();
      u8 = Uint8Array;
      u16 = Uint16Array;
      i32 = Int32Array;
      fleb = new u8([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        1,
        1,
        2,
        2,
        2,
        2,
        3,
        3,
        3,
        3,
        4,
        4,
        4,
        4,
        5,
        5,
        5,
        5,
        0,
        /* unused */
        0,
        0,
        /* impossible */
        0
      ]);
      fdeb = new u8([
        0,
        0,
        0,
        0,
        1,
        1,
        2,
        2,
        3,
        3,
        4,
        4,
        5,
        5,
        6,
        6,
        7,
        7,
        8,
        8,
        9,
        9,
        10,
        10,
        11,
        11,
        12,
        12,
        13,
        13,
        /* unused */
        0,
        0
      ]);
      clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
      freb = function(eb, start) {
        var b = new u16(31);
        for (var i2 = 0; i2 < 31; ++i2) {
          b[i2] = start += 1 << eb[i2 - 1];
        }
        var r = new i32(b[30]);
        for (var i2 = 1; i2 < 30; ++i2) {
          for (var j = b[i2]; j < b[i2 + 1]; ++j) {
            r[j] = j - b[i2] << 5 | i2;
          }
        }
        return { b, r };
      };
      _a = freb(fleb, 2);
      fl = _a.b;
      revfl = _a.r;
      fl[28] = 258, revfl[258] = 28;
      _b = freb(fdeb, 0);
      fd = _b.b;
      revfd = _b.r;
      rev = new u16(32768);
      for (i = 0; i < 32768; ++i) {
        x = (i & 43690) >> 1 | (i & 21845) << 1;
        x = (x & 52428) >> 2 | (x & 13107) << 2;
        x = (x & 61680) >> 4 | (x & 3855) << 4;
        rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
      }
      hMap = (function(cd, mb, r) {
        var s = cd.length;
        var i2 = 0;
        var l = new u16(mb);
        for (; i2 < s; ++i2) {
          if (cd[i2])
            ++l[cd[i2] - 1];
        }
        var le = new u16(mb);
        for (i2 = 1; i2 < mb; ++i2) {
          le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
        }
        var co;
        if (r) {
          co = new u16(1 << mb);
          var rvb = 15 - mb;
          for (i2 = 0; i2 < s; ++i2) {
            if (cd[i2]) {
              var sv = i2 << 4 | cd[i2];
              var r_1 = mb - cd[i2];
              var v = le[cd[i2] - 1]++ << r_1;
              for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
                co[rev[v] >> rvb] = sv;
              }
            }
          }
        } else {
          co = new u16(s);
          for (i2 = 0; i2 < s; ++i2) {
            if (cd[i2]) {
              co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
            }
          }
        }
        return co;
      });
      flt = new u8(288);
      for (i = 0; i < 144; ++i)
        flt[i] = 8;
      for (i = 144; i < 256; ++i)
        flt[i] = 9;
      for (i = 256; i < 280; ++i)
        flt[i] = 7;
      for (i = 280; i < 288; ++i)
        flt[i] = 8;
      fdt = new u8(32);
      for (i = 0; i < 32; ++i)
        fdt[i] = 5;
      flrm = /* @__PURE__ */ hMap(flt, 9, 1);
      fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
      max = function(a) {
        var m = a[0];
        for (var i2 = 1; i2 < a.length; ++i2) {
          if (a[i2] > m)
            m = a[i2];
        }
        return m;
      };
      bits = function(d, p, m) {
        var o = p / 8 | 0;
        return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
      };
      bits16 = function(d, p) {
        var o = p / 8 | 0;
        return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
      };
      shft = function(p) {
        return (p + 7) / 8 | 0;
      };
      slc = function(v, s, e) {
        if (s == null || s < 0)
          s = 0;
        if (e == null || e > v.length)
          e = v.length;
        return new u8(v.subarray(s, e));
      };
      ec = [
        "unexpected EOF",
        "invalid block type",
        "invalid length/literal",
        "invalid distance",
        "stream finished",
        "no stream handler",
        ,
        // determined by compression function
        "no callback",
        "invalid UTF-8 data",
        "extra field too long",
        "date not in range 1980-2099",
        "filename too long",
        "stream finishing",
        "invalid zip data"
        // determined by unknown compression method
      ];
      err = function(ind, msg, nt) {
        var e = new Error(msg || ec[ind]);
        e.code = ind;
        if (Error.captureStackTrace)
          Error.captureStackTrace(e, err);
        if (!nt)
          throw e;
        return e;
      };
      inflt = function(dat, st, buf, dict) {
        var sl = dat.length, dl = dict ? dict.length : 0;
        if (!sl || st.f && !st.l)
          return buf || new u8(0);
        var noBuf = !buf;
        var resize = noBuf || st.i != 2;
        var noSt = st.i;
        if (noBuf)
          buf = new u8(sl * 3);
        var cbuf = function(l2) {
          var bl = buf.length;
          if (l2 > bl) {
            var nbuf = new u8(Math.max(bl * 2, l2));
            nbuf.set(buf);
            buf = nbuf;
          }
        };
        var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
        var tbts = sl * 8;
        do {
          if (!lm) {
            final = bits(dat, pos, 1);
            var type = bits(dat, pos + 1, 3);
            pos += 3;
            if (!type) {
              var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
              if (t > sl) {
                if (noSt)
                  err(0);
                break;
              }
              if (resize)
                cbuf(bt + l);
              buf.set(dat.subarray(s, t), bt);
              st.b = bt += l, st.p = pos = t * 8, st.f = final;
              continue;
            } else if (type == 1)
              lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
            else if (type == 2) {
              var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
              var tl = hLit + bits(dat, pos + 5, 31) + 1;
              pos += 14;
              var ldt = new u8(tl);
              var clt = new u8(19);
              for (var i2 = 0; i2 < hcLen; ++i2) {
                clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
              }
              pos += hcLen * 3;
              var clb = max(clt), clbmsk = (1 << clb) - 1;
              var clm = hMap(clt, clb, 1);
              for (var i2 = 0; i2 < tl; ) {
                var r = clm[bits(dat, pos, clbmsk)];
                pos += r & 15;
                var s = r >> 4;
                if (s < 16) {
                  ldt[i2++] = s;
                } else {
                  var c = 0, n = 0;
                  if (s == 16)
                    n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
                  else if (s == 17)
                    n = 3 + bits(dat, pos, 7), pos += 3;
                  else if (s == 18)
                    n = 11 + bits(dat, pos, 127), pos += 7;
                  while (n--)
                    ldt[i2++] = c;
                }
              }
              var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
              lbt = max(lt);
              dbt = max(dt);
              lm = hMap(lt, lbt, 1);
              dm = hMap(dt, dbt, 1);
            } else
              err(1);
            if (pos > tbts) {
              if (noSt)
                err(0);
              break;
            }
          }
          if (resize)
            cbuf(bt + 131072);
          var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
          var lpos = pos;
          for (; ; lpos = pos) {
            var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
            pos += c & 15;
            if (pos > tbts) {
              if (noSt)
                err(0);
              break;
            }
            if (!c)
              err(2);
            if (sym < 256)
              buf[bt++] = sym;
            else if (sym == 256) {
              lpos = pos, lm = null;
              break;
            } else {
              var add = sym - 254;
              if (sym > 264) {
                var i2 = sym - 257, b = fleb[i2];
                add = bits(dat, pos, (1 << b) - 1) + fl[i2];
                pos += b;
              }
              var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
              if (!d)
                err(3);
              pos += d & 15;
              var dt = fd[dsym];
              if (dsym > 3) {
                var b = fdeb[dsym];
                dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
              }
              if (pos > tbts) {
                if (noSt)
                  err(0);
                break;
              }
              if (resize)
                cbuf(bt + 131072);
              var end = bt + add;
              if (bt < dt) {
                var shift = dl - dt, dend = Math.min(dt, end);
                if (shift + bt < 0)
                  err(3);
                for (; bt < dend; ++bt)
                  buf[bt] = dict[shift + bt];
              }
              for (; bt < end; ++bt)
                buf[bt] = buf[bt - dt];
            }
          }
          st.l = lm, st.p = lpos, st.b = bt, st.f = final;
          if (lm)
            final = 1, st.m = lbt, st.d = dm, st.n = dbt;
        } while (!final);
        return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
      };
      et = /* @__PURE__ */ new u8(0);
      td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
      tds = 0;
      try {
        td.decode(et, { stream: true });
        tds = 1;
      } catch (e) {
      }
    }
  });

  // Mobile/src/zlib-shim.mjs
  var zlib_shim_exports = {};
  __export(zlib_shim_exports, {
    inflateRawSync: () => inflateRawSync
  });
  function inflateRawSync(data, options = {}) {
    const result = inflateSync(data);
    if (result.length > (options.maxOutputLength ?? 512e6)) throw Error("Archive trop volumineuse.");
    return import_buffer3.Buffer.from(result);
  }
  var import_buffer3;
  var init_zlib_shim = __esm({
    "Mobile/src/zlib-shim.mjs"() {
      init_buffer_inject();
      init_browser();
      import_buffer3 = __toESM(require_buffer(), 1);
    }
  });

  // Sources/archive.cjs
  var require_archive = __commonJS({
    "Sources/archive.cjs"(exports, module) {
      "use strict";
      init_buffer_inject();
      var zlib = (init_zlib_shim(), __toCommonJS(zlib_shim_exports));
      var crypto2 = (init_crypto_shim(), __toCommonJS(crypto_shim_exports));
      var { crc32 } = require_submission();
      function unzip(buffer) {
        if (!import_buffer.Buffer.isBuffer(buffer) || buffer.length > 512e6) throw Error("Archive limit\xE9e \xE0 512 Mo.");
        let end = -1;
        for (let i2 = buffer.length - 22; i2 >= Math.max(0, buffer.length - 65557); i2--) if (buffer.readUInt32LE(i2) === 101010256) {
          end = i2;
          break;
        }
        if (end < 0) throw Error("Archive ZIP invalide.");
        const count = buffer.readUInt16LE(end + 10), start = buffer.readUInt32LE(end + 16);
        if (count > 2e4) throw Error("Archive limit\xE9e \xE0 20000 fichiers.");
        let offset = start, total = 0;
        const files = {};
        for (let i2 = 0; i2 < count; i2++) {
          if (buffer.readUInt32LE(offset) !== 33639248) throw Error("Index ZIP invalide.");
          const method = buffer.readUInt16LE(offset + 10), crc = buffer.readUInt32LE(offset + 16), packed = buffer.readUInt32LE(offset + 20), size = buffer.readUInt32LE(offset + 24), nameLength = buffer.readUInt16LE(offset + 28), extra = buffer.readUInt16LE(offset + 30), comment = buffer.readUInt16LE(offset + 32), local = buffer.readUInt32LE(offset + 42), name = buffer.subarray(offset + 46, offset + 46 + nameLength).toString("utf8");
          if (name.startsWith("/") || name.includes("\\") || name.includes(":") || name.split("/").some((s) => s === ".." || s === ".")) throw Error("Chemin ZIP interdit.");
          offset += 46 + nameLength + extra + comment;
          if (Object.hasOwn(files, name)) throw Error("Fichier ZIP en double.");
          if ((total += size) > 512e6) throw Error("Contenu d\xE9compress\xE9 limit\xE9 \xE0 512 Mo.");
          if (buffer.readUInt32LE(local) !== 67324752) throw Error("Entr\xE9e ZIP invalide.");
          const pos = local + 30 + buffer.readUInt16LE(local + 26) + buffer.readUInt16LE(local + 28), source = buffer.subarray(pos, pos + packed);
          const data = method === 0 ? source : method === 8 ? zlib.inflateRawSync(source, { maxOutputLength: 512e6 - total + size }) : null;
          if (!data || data.length !== size || crc32(data) !== crc) throw Error("Fichier ZIP corrompu.");
          files[name] = data;
        }
        return files;
      }
      function checkManifest(files) {
        if (!files["MANIFESTE.json"]) throw Error("Le manifeste du projet manque.");
        const m = JSON.parse(files["MANIFESTE.json"].toString("utf8"));
        if (!["declic-web-remise", "declic-web-sauvegarde"].includes(m.format) || m.version !== 1 || !Array.isArray(m.files)) throw Error("Format de projet non reconnu.");
        for (const entry of m.files) {
          if (!files[entry.name] || crypto2.createHash("sha256").update(files[entry.name]).digest("hex") !== entry.sha256) throw Error("Le fichier " + entry.name + " ne correspond pas au manifeste.");
        }
        if (Object.keys(files).some((k) => k !== "MANIFESTE.json" && !m.files.some((e) => e.name === k))) throw Error("Fichier non d\xE9clar\xE9 dans le manifeste.");
        return m;
      }
      module.exports = { unzip, checkManifest };
    }
  });

  // Sources/export-payload.cjs
  var require_export_payload = __commonJS({
    "Sources/export-payload.cjs"(exports, module) {
      "use strict";
      init_buffer_inject();
      var MAX_PROJECT_JSON_BYTES = 64 * 1024 * 1024;
      var MAX_MOCKUP_IMAGE_BYTES = 20 * 1024 * 1024;
      function mockupPayload2(name, data, mime) {
        const allowed = { "image/png": ".png", "image/svg+xml": ".svg", "text/html": ".html" };
        if (!Object.hasOwn(allowed, mime) || typeof name !== "string" || name.length > 160 || /[\\/\u0000-\u001f]/.test(name) || !name.endsWith(allowed[mime])) throw Error("Nom ou format de maquette invalide.");
        const bytes = import_buffer.Buffer.from(data);
        const maximum = mime === "text/html" ? MAX_PROJECT_JSON_BYTES : MAX_MOCKUP_IMAGE_BYTES;
        if (!bytes.length || bytes.length > maximum) throw Error("La maquette est vide ou trop volumineuse.");
        if (mime === "image/png" && !bytes.subarray(0, 8).equals(import_buffer.Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) throw Error("L\u2019image PNG de la maquette est invalide.");
        if (mime === "image/svg+xml" && !bytes.toString("utf8").trimStart().startsWith("<svg")) throw Error("Le dessin SVG de la maquette est invalide.");
        if (mime === "text/html" && !/^<!doctype html>/i.test(bytes.toString("utf8").trimStart())) throw Error("Le document HTML de la maquette est invalide.");
        return { name, bytes, mime };
      }
      module.exports = { mockupPayload: mockupPayload2, MAX_PROJECT_JSON_BYTES, MAX_MOCKUP_IMAGE_BYTES };
    }
  });

  // Sources/coherence.cjs
  var require_coherence = __commonJS({
    "Sources/coherence.cjs"(exports, module) {
      init_buffer_inject();
      var D3 = require_domain();
      function coherence(project2, history) {
        const notes = D3.audit(project2.scenes).map((message) => ({ kind: "carte", message }));
        if (!history || typeof history !== "object" || !history.scenes || typeof history.scenes !== "object") {
          notes.push({ kind: "information", message: "Ton JSON utilise un autre format que le mod\xE8le. V\xE9rifie et documente le lien entre tes donn\xE9es et tes sc\xE8nes." });
          return notes;
        }
        const starts = project2.scenes.filter((scene) => scene.type === "debut");
        if (starts.length === 1 && history.depart !== starts[0].id) notes.push({ kind: "ecart", message: "Le d\xE9part du JSON ne correspond pas au d\xE9but du logigramme." });
        const map = new Map(project2.scenes.map((scene) => [scene.id, scene]));
        for (const scene of project2.scenes) {
          const saved = history.scenes[scene.id];
          if (!saved) {
            notes.push({ kind: "ecart", message: scene.id + " existe dans la carte mais pas dans histoire.json." });
            continue;
          }
          if (saved.texte !== scene.text || saved.titre !== scene.title) notes.push({ kind: "ecart", message: scene.id + " a un titre ou un texte diff\xE9rent dans le JSON. Mets \xE0 jour ton sc\xE9nario si ce changement est intentionnel." });
          const choices = Object.values(saved.choix || {}), targets = scene.choices.map((choice) => choice.target).sort();
          if (JSON.stringify(targets) !== JSON.stringify(choices.map((choice) => choice.destination).sort())) notes.push({ kind: "ecart", message: scene.id + " : les destinations des choix diff\xE8rent entre carte et JSON." });
          for (const choice of scene.choices) {
            const matches = choices.filter((value) => value.destination === choice.target && value.label === choice.label);
            if (matches.length !== 1) continue;
            for (const rule of ["ajout", "besoin"]) if ((choice[rule] || "").trim() !== (typeof matches[0][rule] === "string" ? matches[0][rule] : "").trim()) notes.push({ kind: "ecart", message: scene.id + " \xB7 " + choice.label + " : " + (rule === "ajout" ? "l\u2019objet obtenu" : "l\u2019objet n\xE9cessaire") + " diff\xE8re entre la carte et le JSON. Compare cette r\xE8gle dans l\u2019atelier W04." });
          }
        }
        for (const [id, scene] of Object.entries(history.scenes)) {
          if (!map.has(id)) notes.push({ kind: "ecart", message: id + " a \xE9t\xE9 ajout\xE9 au JSON. Ajoute-le aussi \xE0 ton logigramme si tu le conserves." });
          for (const choice of Object.values(scene.choix || {})) if (!history.scenes[choice.destination]) notes.push({ kind: "erreur", message: id + " : une destination du JSON est introuvable (" + choice.destination + ")." });
        }
        return notes;
      }
      module.exports = { coherence };
    }
  });

  // Mobile/src/browser-bridge.mjs
  init_buffer_inject();
  var import_buffer4 = __toESM(require_buffer(), 1);
  var import_domain = __toESM(require_domain(), 1);
  var import_submission = __toESM(require_submission(), 1);
  var import_archive = __toESM(require_archive(), 1);
  var import_export_payload = __toESM(require_export_payload(), 1);
  var import_coherence = __toESM(require_coherence(), 1);

  // Mobile/src/storage.mjs
  init_buffer_inject();
  var DB = "declic-web-local-v1";
  var opening;
  function database() {
    return opening ??= new Promise((resolve, reject) => {
      const request = indexedDB.open(DB, 1);
      request.onupgradeneeded = () => {
        request.result.createObjectStore("projects");
        request.result.createObjectStore("files");
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(Error("Le stockage local ne peut pas \xEAtre ouvert : " + request.error?.message));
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
  async function entries(store) {
    const db = await database();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store), object = tx.objectStore(store), keys = object.getAllKeys(), values = object.getAll();
      tx.oncomplete = () => resolve(keys.result.map((key, i2) => [key, values.result[i2]]));
      tx.onerror = () => reject(tx.error);
    });
  }

  // Mobile/src/runtime-client.mjs
  init_buffer_inject();
  var LAB = /* @__PURE__ */ new Set(["php", "sql"]);
  function createRuntimeClient({
    workerFactory = () => new Worker(new URL("php-worker.js", document.baseURI), { type: "module", name: "declic-php-sqlite" }),
    setTimer = setTimeout,
    clearTimer = clearTimeout
  } = {}) {
    let worker, sequence = 0, active, booted = false, queue = Promise.resolve();
    function reset(message) {
      const previous = worker;
      worker = null;
      booted = false;
      previous?.terminate();
      const item = active;
      active = null;
      if (item) {
        clearTimer(item.timer);
        item.reject(Error(message));
      }
    }
    function start() {
      if (worker) return worker;
      const current = workerFactory();
      worker = current;
      current.onmessage = (event) => {
        if (worker !== current || !active || event.data.id !== active.id) return;
        const item = active;
        active = null;
        clearTimer(item.timer);
        event.data.ok ? item.resolve(event.data.value) : item.reject(Error(event.data.error));
      };
      current.onerror = (event) => {
        if (worker === current) reset("Le moteur local a rencontr\xE9 une erreur : " + event.message);
      };
      return current;
    }
    function call(method, args, limit) {
      const current = start();
      return new Promise((resolve, reject) => {
        const id = ++sequence;
        active = { id, resolve, reject, timer: setTimer(() => reset("Le moteur PHP a \xE9t\xE9 arr\xEAt\xE9 : v\xE9rifie les boucles et recommence. Les fichiers d\xE9j\xE0 enregistr\xE9s sont conserv\xE9s."), limit) };
        try {
          current.postMessage({ id, method, args });
        } catch (error) {
          reset("Impossible de d\xE9marrer le moteur local : " + error.message);
        }
      });
    }
    function rpc2(method, ...args) {
      const result = queue.catch(() => {
      }).then(async () => {
        if (LAB.has(method) && !booted) {
          await call("boot", [], 9e4);
          booted = true;
        }
        return call(method, args, method === "request" ? 45e3 : LAB.has(method) ? 1e4 : 9e4);
      });
      queue = result.catch(() => {
      });
      return result;
    }
    return { rpc: rpc2, dispose: () => reset("Le moteur local a \xE9t\xE9 ferm\xE9. Les fichiers enregistr\xE9s sont conserv\xE9s.") };
  }
  var client = createRuntimeClient();
  var rpc = client.rpc;

  // Mobile/src/detached-editors.mjs
  init_buffer_inject();
  function detachedEditors({ rpc: rpc2, reload: reload2, emit: emit2, readProject }) {
    const windows = /* @__PURE__ */ new Map(), settings = /* @__PURE__ */ new Map(), pending = /* @__PURE__ */ new Map();
    function dispatch(state, name, value) {
      for (const callback of state.events.get(name) || []) callback(value);
    }
    async function finish(id, reason = "normal", last) {
      const state = windows.get(id);
      if (!state || state.finishing) return state?.finishing;
      state.finishing = (async () => {
        if (!state.loaded) state.readyReject(Error("La fen\xEAtre de code a \xE9t\xE9 ferm\xE9e avant son ouverture."));
        try {
          if (last?.file && typeof last.value === "string") {
            await rpc2("ideWrite", id, last.file, last.value);
            reload2(id);
          }
          await state.writes;
        } catch (error) {
          emit2("editor-save-error", error.message);
          throw error;
        } finally {
          clearInterval(state.poll);
          clearTimeout(state.readyTimer);
          windows.delete(id);
          state.events.clear();
          emit2("editor-closed", { id, reason: state.reason || reason });
        }
      })();
      return state.finishing;
    }
    function attach(id, token, child) {
      const state = windows.get(id);
      if (!state || state.token !== token || state.tab !== child) throw Error("Rouvre cette fen\xEAtre depuis le studio.");
      const call = async (name, ...args) => {
        try {
          return { ok: true, value: await methods[name](...args) };
        } catch (error) {
          return { ok: false, error: error.message };
        }
      };
      return {
        open: () => call("open", id),
        ideList: () => call("ideList", id),
        ideRead: (_id, name) => call("ideRead", id, name),
        ideWrite: async (_id, name, value) => {
          const write = rpc2("ideWrite", id, name, value);
          state.writes = write;
          try {
            await write;
            reload2(id);
            return { ok: true, value: true };
          } catch (error) {
            emit2("editor-save-error", error.message);
            dispatch(state, "error", error.message);
            return { ok: false, error: error.message };
          }
        },
        editorReady: async (error) => {
          if (error) state.readyReject(Error(error));
          else {
            state.loaded = true;
            state.readyResolve(true);
            dispatch(state, "options", settings.get(id) || {});
          }
          return { ok: true, value: true };
        },
        editorFlushAck: async (nonce, error) => {
          const item = pending.get(nonce);
          if (item) {
            clearTimeout(item.timer);
            pending.delete(nonce);
            error ? item.reject(Error(error)) : item.resolve(true);
          }
          return { ok: true, value: true };
        },
        onEditorOptions(callback) {
          state.events.set("options", /* @__PURE__ */ new Set([callback]));
        },
        onEditorFlush(callback) {
          state.events.set("flush", /* @__PURE__ */ new Set([callback]));
        },
        onEditorSaveError(callback) {
          state.events.set("error", /* @__PURE__ */ new Set([callback]));
        },
        onClose() {
        },
        closed(last) {
          void finish(id, "normal", last).catch(() => {
          });
        }
      };
    }
    async function flush(id, closing = false) {
      const state = windows.get(id);
      if (!state) return true;
      if (state.tab.closed) return finish(id);
      await state.ready;
      const nonce = crypto.randomUUID();
      await new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          pending.delete(nonce);
          reject(Error("La fen\xEAtre de code ne r\xE9pond pas. V\xE9rifie son enregistrement."));
        }, 15e3);
        pending.set(nonce, { resolve, reject, timer });
        dispatch(state, "flush", { nonce, closing });
      });
      await state.writes;
      return true;
    }
    const methods = {
      open: readProject,
      ideList: (id) => rpc2("ideList", id),
      ideRead: (...args) => rpc2("ideRead", ...args),
      async ideDetachEditor(id, file) {
        const existing = windows.get(id);
        if (existing && !existing.tab.closed) {
          existing.tab.focus();
          return true;
        }
        const tab = window.open("about:blank", "declic-code-" + id);
        if (!tab) throw Error("Les fen\xEAtres s\xE9par\xE9es sont bloqu\xE9es ici. Utilise \xAB Agrandir l\u2019\xE9diteur \xBB ou autorise les fen\xEAtres de ce site.");
        let readyResolve, readyReject;
        const ready = new Promise((resolve, reject) => {
          readyResolve = resolve;
          readyReject = reject;
        }), token = crypto.randomUUID();
        ready.catch(() => {
        });
        const state = { tab, token, ready, readyResolve, readyReject, events: /* @__PURE__ */ new Map(), writes: Promise.resolve() };
        windows.set(id, state);
        state.poll = setInterval(() => {
          if (tab.closed) void finish(id).catch(() => {
          });
        }, 400);
        state.readyTimer = setTimeout(() => {
          readyReject(Error("La fen\xEAtre de code ne s\u2019est pas ouverte. R\xE9essaie depuis le studio."));
          tab.close();
        }, 6e4);
        try {
          const saved = await readProject(id);
          if (!settings.has(id)) settings.set(id, saved.editorOptions || {});
          const url = new URL("browser-editor.html", document.baseURI);
          url.search = new URLSearchParams({ project: id, file, token });
          tab.location = url;
          await ready;
          clearTimeout(state.readyTimer);
          return true;
        } catch (error) {
          tab.close();
          await finish(id).catch(() => {
          });
          throw error;
        }
      },
      ideEditorOptions(id, options) {
        settings.set(id, options);
        const state = windows.get(id);
        if (state) dispatch(state, "options", options);
        return options;
      },
      ideEditorFlush: (id) => flush(id),
      async ideEditorClose(id, reason = "normal") {
        const state = windows.get(id);
        if (!state) return true;
        state.reason = reason;
        try {
          await flush(id, true);
        } catch (error) {
          state.reason = null;
          dispatch(state, "error", error.message);
          throw error;
        }
        state.tab.close();
        await finish(id, reason);
        return true;
      },
      async closeAll() {
        for (const id of windows.keys()) await methods.ideEditorClose(id);
      }
    };
    return { methods, attach };
  }

  // Mobile/src/folder-import.mjs
  init_buffer_inject();
  function relativeMediaName(file) {
    const name = file.webkitRelativePath || file.relativePath || file.name;
    if (typeof name !== "string" || name.includes("\\") || name.includes(":")) throw Error("Chemin de fichier invalide.");
    const parts = name.split("/");
    if (parts.some((part) => !part || part === "." || part === ".." || part.startsWith("."))) throw Error("Chemin de fichier invalide.");
    return parts.map((part) => part.replace(/[^a-zA-Z0-9_.-]/g, "_")).join("/");
  }
  async function collectFolderItems(items) {
    const result = [];
    async function visit(entry, prefix = "") {
      if (result.length >= 1e4) throw Error("Importe un dossier de moins de 10 000 \xE9l\xE9ments \xE0 la fois.");
      if (entry.name.startsWith(".") || ["node_modules", "runtime"].includes(entry.name)) return;
      const relativePath = prefix + entry.name;
      if (entry.isDirectory) {
        result.push({ name: entry.name, relativePath, isDirectory: true });
        const reader = entry.createReader();
        for (; ; ) {
          const batch = await new Promise((resolve, reject) => reader.readEntries(resolve, reject));
          if (!batch.length) break;
          for (const child of batch) await visit(child, relativePath + "/");
        }
      } else {
        const file = await new Promise((resolve, reject) => entry.file(resolve, reject));
        result.push({ name: file.name, size: file.size, type: file.type, relativePath, arrayBuffer: () => file.arrayBuffer() });
      }
    }
    const roots = items.map((item) => ({ entry: item.webkitGetAsEntry?.(), file: item.getAsFile?.() }));
    for (const { entry, file } of roots) {
      if (entry) await visit(entry);
      else if (file) result.push(file);
    }
    return result;
  }
  function installFolderImport() {
    function folderAt(button) {
      if (!button) return ".";
      const name = button.dataset.ideFile;
      return button.textContent.trim().startsWith("\u{1F4C1}") ? name : name.includes("/") ? name.slice(0, name.lastIndexOf("/")) : ".";
    }
    document.addEventListener("drop", (event) => {
      if (!event.target.closest(".file-tree") || !Array.from(event.dataTransfer?.items || []).some((item) => item.webkitGetAsEntry?.()?.isDirectory)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const items = Array.from(event.dataTransfer.items), folder = folderAt(event.target.closest("[data-ide-file]"));
      collectFolderItems(items).then((files) => window.importDropFiles(files, folder)).catch((error) => {
        if (typeof window.toast === "function") window.toast(error.message);
        else {
          const toast2 = document.querySelector("#toast");
          if (toast2) toast2.textContent = error.message;
        }
      });
    }, true);
    const content2 = document.querySelector("#content");
    if (!content2) return;
    const addButton = () => {
      if (document.querySelector("#ideImportFolder") || !document.querySelector("#ideFolder") || window.DeclicAndroid) return;
      const input = document.createElement("input");
      input.type = "file";
      input.multiple = true;
      input.hidden = true;
      if (!("webkitdirectory" in input)) return;
      input.webkitdirectory = true;
      const button = document.createElement("button");
      button.id = "ideImportFolder";
      button.textContent = "Importer un dossier";
      button.title = "Conserve ses fichiers et ses sous-dossiers.";
      button.onclick = () => input.click();
      input.onchange = () => {
        const files = Array.from(input.files);
        input.value = "";
        if (files.length) window.importDropFiles(files, folderAt(document.querySelector("#ideFiles [data-ide-file].active")));
      };
      document.querySelector("#ideFolder").insertAdjacentElement("afterend", button);
      button.insertAdjacentElement("afterend", input);
    };
    new MutationObserver(addButton).observe(content2, { childList: true });
    addButton();
  }

  // Mobile/src/browser-bridge.mjs
  init_crypto_shim();
  var live = /* @__PURE__ */ new Map();
  var previews = /* @__PURE__ */ new Map();
  var listeners = /* @__PURE__ */ new Map();
  var urls = /* @__PURE__ */ new Set();
  var embedded = null;
  var activePreview = null;
  var registration;
  var labPreviewURL = null;
  var emit = (name, value) => {
    for (const fn of listeners.get(name) || []) fn(value);
  };
  var on = (name) => (callback) => {
    if (!listeners.has(name)) listeners.set(name, /* @__PURE__ */ new Set());
    listeners.get(name).add(callback);
  };
  function projectId(id) {
    if (typeof id !== "string" || !/^[a-f0-9-]{36}$/.test(id)) throw Error("Dossier inconnu.");
    return id;
  }
  function slug(value) {
    return import_submission.default.slug(value) || "mon-projet";
  }
  async function choose(multiple = false, accept = ".zip,.json") {
    return new Promise((resolve) => {
      const input = document.createElement("input");
      input.type = "file";
      input.multiple = multiple;
      input.accept = accept;
      input.hidden = true;
      document.body.append(input);
      input.onchange = () => {
        const selected = [...input.files];
        input.remove();
        resolve(selected);
      };
      input.addEventListener("cancel", () => {
        input.remove();
        resolve([]);
      }, { once: true });
      input.click();
    });
  }
  async function saveBlob(name, blob) {
    if (window.DeclicAndroid?.saveBase64) {
      const bytes = new Uint8Array(await blob.arrayBuffer());
      let binary = "";
      for (let i2 = 0; i2 < bytes.length; i2 += 16384) binary += String.fromCharCode(...bytes.subarray(i2, i2 + 16384));
      return await window.DeclicAndroid.saveBase64(name, blob.type || "application/octet-stream", btoa(binary)) ? name : null;
    }
    const url = URL.createObjectURL(blob), link = document.createElement("a");
    link.href = url;
    link.download = name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 6e4);
    return name;
  }
  function download(name, data, type) {
    return saveBlob(name, new Blob([data], { type }));
  }
  async function workFiles(id) {
    const files = {};
    if (id) for (const [name, bytes] of await rpc("allFiles", projectId(id))) files["07-Projet/" + name + (bytes === null ? "/" : "")] = bytes === null ? import_buffer4.Buffer.alloc(0) : import_buffer4.Buffer.from(bytes);
    return files;
  }
  function manifest(files, format, extra = {}) {
    return JSON.stringify({ format, version: 1, created: (/* @__PURE__ */ new Date()).toISOString(), ...extra, files: Object.entries(files).filter(([name]) => name !== "MANIFESTE.json").map(([name, value]) => ({ name, sha256: hash(value) })) }, null, 2);
  }
  var hash = (value) => createHash("sha256").update(value).digest("hex");
  async function importProject() {
    const [file] = await choose();
    if (!file) return null;
    if (file.size > 512e6) throw Error("Fichier limit\xE9 \xE0 512 Mo.");
    let project2, files;
    if (/\.zip$/i.test(file.name)) {
      files = import_archive.default.unzip(import_buffer4.Buffer.from(await file.arrayBuffer()));
      import_archive.default.checkManifest(files);
      if (!files["05-Dossier-modifiable.json"]) throw Error("Dossier modifiable absent de l\u2019archive.");
      project2 = import_domain.default.validate(JSON.parse(files["05-Dossier-modifiable.json"].toString("utf8")));
    } else {
      if (file.size > 64 * 1024 * 1024) throw Error("JSON limit\xE9 \xE0 64 Mo.");
      project2 = import_domain.default.validate(JSON.parse(await file.text()));
    }
    project2.name = import_domain.default.importedName(project2.name, (await entries("projects")).map(([, value]) => value.name));
    const id = crypto.randomUUID();
    if (files) {
      const restored = [];
      for (const [name, bytes] of Object.entries(files)) if (name.startsWith("07-Projet/")) {
        const relative = name.slice(10);
        if (relative.endsWith("/")) restored.push([relative.slice(0, -1), null]);
        else {
          if (!/\.(html?|php|css|js|json|sql|txt|md|svg|png|jpg|jpeg|gif|webp|avif|mp3|ogg|wav|mp4|webm|mov|pdf|sqlite|cmd)$/i.test(relative)) throw Error("Type de fichier non accept\xE9 : " + relative);
          restored.push([relative, new Uint8Array(bytes)]);
        }
      }
      if (restored.length) await rpc("restoreFiles", id, restored);
    }
    await put("projects", id, project2);
    return { id, project: project2 };
  }
  async function serviceWorker() {
    if (!("serviceWorker" in navigator)) throw Error("Ce navigateur ne permet pas le serveur PHP hors ligne. Utilise une version r\xE9cente de Chrome, Edge ou Firefox.");
    registration ??= navigator.serviceWorker.register(new URL("sw.js", document.baseURI), { scope: new URL("./", document.baseURI).pathname });
    await registration;
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(Error("Le mode local se pr\xE9pare. Recharge la page puis r\xE9essaie.")), 6e4);
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        clearTimeout(timer);
        resolve();
      }, { once: true });
    });
  }
  function previewURL(id, route = "/", root = "public") {
    projectId(id);
    if (typeof root !== "string" || root !== "." && root.split("/").some((v) => !v || v === "." || v === "..") || root.includes("\\")) throw Error("Racine du site invalide.");
    if (typeof route !== "string" || !route.startsWith("/") || route.includes("..")) throw Error("Adresse de page invalide.");
    return new URL("__projects/" + id + "/" + encodeURIComponent(root) + route, document.baseURI).href;
  }
  async function showPreview(id, route, bounds, root) {
    await serviceWorker();
    await rpc("ideList", id);
    const target = document.querySelector("#idePreview");
    if (!target) throw Error("Ouvre le studio pour afficher le rendu.");
    embedded?.remove();
    embedded = document.createElement("iframe");
    embedded.title = "Rendu de mon projet PHP";
    embedded.sandbox = "allow-same-origin allow-scripts allow-forms allow-modals allow-downloads";
    embedded.className = "browser-preview";
    target.style.position = "relative";
    target.append(embedded);
    const url = previewURL(id, route, root);
    activePreview = { id, route, root, url };
    embedded.src = url;
    return url;
  }
  function reload(id) {
    if (live.get(id) === false) return;
    if (activePreview?.id === id && embedded) embedded.src = activePreview.url;
    const tab = previews.get(id);
    try {
      if (tab && !tab.closed) tab.location.reload();
    } catch {
    }
  }
  var codeWindows = detachedEditors({ rpc, reload, emit, readProject: async (id) => {
    const value = await get("projects", projectId(id));
    if (!value) throw Error("Dossier introuvable.");
    return import_domain.default.validate(value);
  } });
  window.DeclicDetached = { attach: codeWindows.attach };
  async function media(id, folder = "public/media", selected) {
    const files = selected || await choose(true, ".png,.jpg,.jpeg,.gif,.webp,.avif,.mp3,.ogg,.wav,.mp4,.webm,.mov,.svg,.pdf,.html,.php,.css,.js,.json,.sql,.txt,.md");
    if (!files.length) return null;
    const known = new Set((await rpc("ideList", id)).map((f) => f.name)), restored = [];
    let skipped = 0, imported = 0;
    for (const file of files) {
      let clean2;
      try {
        clean2 = relativeMediaName(file);
      } catch {
        skipped++;
        continue;
      }
      const prefix = folder === "." ? "" : folder + "/";
      if (file.isDirectory) {
        if (!known.has(prefix + clean2)) {
          known.add(prefix + clean2);
          restored.push([prefix + clean2, null]);
        }
        continue;
      }
      if (file.size > 2e8 || !/\.(html?|php|css|js|json|sql|txt|md|svg|png|jpg|jpeg|gif|webp|avif|mp3|ogg|wav|mp4|webm|mov|pdf)$/i.test(clean2)) {
        skipped++;
        continue;
      }
      const extension = clean2.includes(".") ? clean2.slice(clean2.lastIndexOf(".")) : "", stem = clean2.slice(0, clean2.length - extension.length);
      let name = prefix + clean2, n = 2;
      while (known.has(name)) name = prefix + stem + "-" + n++ + extension;
      known.add(name);
      restored.push([name, new Uint8Array(await file.arrayBuffer())]);
      imported++;
    }
    const list = await rpc("restoreFiles", id, restored);
    reload(id);
    return { files: list, imported, skipped };
  }
  var implementations = {
    async list() {
      return (await entries("projects")).map(([id, p]) => ({ id, name: p.name }));
    },
    async create(name, example) {
      if (typeof name !== "string" || !name.trim() || name.length > 120) throw Error("Donne un nom de 1 \xE0 120 caract\xE8res.");
      const project2 = example ? import_domain.default.example() : import_domain.default.blank();
      project2.name = name.trim();
      const id = crypto.randomUUID();
      await put("projects", id, project2);
      navigator.storage?.persist?.().catch(() => {
      });
      return { id, project: project2 };
    },
    async open(id) {
      const project2 = await get("projects", projectId(id));
      if (!project2) throw Error("Dossier introuvable dans ce navigateur. Importe ton ZIP pour le reprendre ici.");
      return import_domain.default.validate(project2);
    },
    async save(id, project2) {
      import_domain.default.validate(project2);
      await put("projects", projectId(id), project2);
      return project2.updated;
    },
    import: importProject,
    async exportMockup(name, data, mime) {
      const file = (0, import_export_payload.mockupPayload)(name, data, mime);
      return download(file.name, file.bytes, file.mime);
    },
    async export(project2, kind, content2, label) {
      import_domain.default.validate(project2);
      if (!["json", "html", "svg"].includes(kind)) throw Error("Format inconnu.");
      return download(import_domain.default.exportFilename(project2, kind, label), kind === "json" ? JSON.stringify(project2, null, 2) : content2, { json: "application/json", html: "text/html", svg: "image/svg+xml" }[kind]);
    },
    async backup(project2, id) {
      import_domain.default.validate(project2);
      const files = { "05-Dossier-modifiable.json": JSON.stringify(project2, null, 2), ...await workFiles(id) };
      files["MANIFESTE.json"] = manifest(files, "declic-web-sauvegarde");
      return download(slug(project2.name) + "-projet-complet.zip", import_submission.default.zip(files), "application/zip");
    },
    async submission(project2, metadata, svg, id, stage) {
      const result = import_submission.default.build(project2, metadata, svg, { partial: !!stage, stage });
      Object.assign(result.files, await workFiles(id));
      const meta = JSON.parse(result.files["MANIFESTE.json"]);
      result.files["MANIFESTE.json"] = manifest(result.files, "declic-web-remise", { etape: meta.etape, pointsACompleter: meta.pointsACompleter, eleve: meta.eleve });
      return download(result.filename, import_submission.default.zip(result.files), "application/zip");
    },
    async preview(html) {
      if (typeof html !== "string" || html.length > 2e5) throw Error("Aper\xE7u trop volumineux.");
      await serviceWorker();
      const url = new URL("__lab/" + crypto.randomUUID() + ".html", document.baseURI).href, cache = await caches.open("declic-lab-previews");
      if (labPreviewURL) await cache.delete(labPreviewURL);
      await cache.put(url, new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'; sandbox allow-scripts", "Cache-Control": "no-store" } }));
      labPreviewURL = url;
      document.querySelector("#preview")?.setAttribute("sandbox", "allow-scripts allow-same-origin");
      return url;
    },
    php: (code) => rpc("php", code),
    sql: (code) => rpc("sql", code),
    async example() {
      const templates = await (await fetch(new URL("templates.json", document.baseURI))).json();
      return download("Exemple-PHP.zip", import_submission.default.zip(templates["exemple-php"]), "application/zip");
    },
    async print() {
      window.print();
      return true;
    },
    async exportVideo(title, data) {
      const bytes = new Uint8Array(data);
      if (bytes.length < 1e3 || bytes[0] !== 26 || bytes[1] !== 69 || bytes[2] !== 223 || bytes[3] !== 163) throw Error("Le fichier vid\xE9o WebM est invalide.");
      return download(slug(title) + ".webm", bytes, "video/webm");
    },
    async ideInit(id, project2) {
      await codeWindows.methods.ideEditorClose(id, "mutation");
      return rpc("ideInit", id, project2);
    },
    ideInitCRUD: (id) => rpc("ideInitCRUD", id),
    ideList: (id) => rpc("ideList", id),
    ideRead: (...args) => rpc("ideRead", ...args),
    async ideWrite(id, name, value) {
      const result = await rpc("ideWrite", id, name, value);
      reload(id);
      return result;
    },
    ...Object.fromEntries(["ideImage", "ideCreate", "ideRemove", "ideMkdir", "ideRename", "ideRestore", "ideSQL", "ideLogs"].map((method) => [method, (...args) => rpc(method, ...args)])),
    async ideStart(id, root) {
      await serviceWorker();
      await rpc("ideList", id);
      return { url: previewURL(id, "/", root) };
    },
    async ideLive(id, value) {
      projectId(id);
      live.set(id, !!value);
      return true;
    },
    async ideStop(id) {
      if (activePreview?.id === id) {
        embedded?.remove();
        embedded = null;
        activePreview = null;
      }
      const tab = previews.get(id);
      if (tab && !tab.closed) tab.close();
      previews.delete(id);
      return true;
    },
    async ideHide() {
      if (embedded) embedded.hidden = true;
      return true;
    },
    ideShow: showPreview,
    async ideBounds(bounds) {
      if (embedded) embedded.hidden = bounds?.visible === false;
      return true;
    },
    async ideDetach(id, route, root) {
      const url = previewURL(id, route, root), tab = window.open("about:blank", "declic-apercu-" + id);
      if (!tab) throw Error("Autorise les fen\xEAtres suppl\xE9mentaires, ou garde le rendu dans le studio.");
      await serviceWorker();
      if (embedded) embedded.hidden = true;
      tab.location = url;
      previews.set(id, tab);
      return url;
    },
    async ideDetachConsole(id) {
      const tab = window.open("about:blank", "declic-console-" + id);
      if (!tab) throw Error("Autorise les fen\xEAtres suppl\xE9mentaires pour d\xE9tacher la console.");
      tab.document.title = "Console PHP locale";
      const pre = tab.document.createElement("pre");
      pre.style.cssText = "white-space:pre-wrap;font:15px/1.6 monospace;padding:20px";
      tab.document.body.append(pre);
      const refresh = async () => {
        if (tab.closed) return;
        pre.textContent = await rpc("ideLogs", id);
        setTimeout(refresh, 1e3);
      };
      refresh();
      return true;
    },
    ...codeWindows.methods,
    async ideRename(id, from, to) {
      await codeWindows.methods.ideEditorClose(id, "mutation");
      return rpc("ideRename", id, from, to);
    },
    async ideRemove(id, name) {
      await codeWindows.methods.ideEditorClose(id, "mutation");
      return rpc("ideRemove", id, name);
    },
    // « Exporter pour VS Code » : même contenu que la version Windows (workspace.files), téléchargé ou enregistré par Android.
    async ideExport(id) {
      const files = await workFiles(projectId(id));
      if (!Object.keys(files).length) throw Error("Aucun fichier \xE0 exporter.");
      return download("projet-web-sources.zip", import_submission.default.zip(files), "application/zip");
    },
    async ideMedia(id, folder) {
      const result = await media(id, folder);
      return result?.files || null;
    },
    async importDropped(id, files, folder) {
      return media(id, folder || ".", [...files]);
    },
    async ideMigrate(id) {
      const list = await rpc("ideList", id), targets = ["data/histoire.sqlite", "histoire-sql.php", "public/jeu-sql.php"];
      for (const target of targets) if (list.some((item) => item.name === target)) throw Error(target + " existe d\xE9j\xE0. Conserve ou renomme cet \xE9l\xE9ment avant la migration.");
      const code = await rpc("ideRead", id, "public/index.php"), source = "$histoire = json_decode(file_get_contents('../histoire.json'), true);";
      if (code.split(source).length !== 2) throw Error("Le chargement JSON a \xE9t\xE9 personnalis\xE9. Compare ce passage avec le mod\xE8le avant la migration automatique. Aucun fichier n\u2019a \xE9t\xE9 remplac\xE9.");
      const history = JSON.parse(await rpc("ideRead", id, "histoire.json")), quote = (value) => value == null ? "NULL" : "'" + String(value).replace(/'/g, "''") + "'", statements = ["BEGIN", "CREATE TABLE meta(cle TEXT PRIMARY KEY,valeur TEXT NOT NULL)", "CREATE TABLE scenes(id TEXT PRIMARY KEY,titre TEXT NOT NULL,texte TEXT NOT NULL,fin INTEGER NOT NULL)", "CREATE TABLE choix(id TEXT NOT NULL,scene_id TEXT NOT NULL,destination TEXT NOT NULL,label TEXT NOT NULL,besoin TEXT,ajout TEXT,effet TEXT,PRIMARY KEY(scene_id,id))", "CREATE TABLE objets(nom TEXT PRIMARY KEY)", "CREATE TABLE illustrations(scene_id TEXT PRIMARY KEY,src TEXT NOT NULL,alt TEXT NOT NULL)", `INSERT INTO meta VALUES('titre',${quote(history.titre)}),('depart',${quote(history.depart)})`];
      let count = 0;
      for (const [sceneId, scene] of Object.entries(history.scenes)) {
        statements.push("INSERT INTO scenes VALUES(" + [sceneId, scene.titre, scene.texte, scene.fin ? 1 : 0].map(quote).join(",") + ")");
        for (const [key, choice] of Object.entries(scene.choix || {})) {
          if (!history.scenes[choice.destination]) throw Error("Destination absente : " + choice.destination);
          statements.push("INSERT INTO choix VALUES(" + [key, sceneId, choice.destination, choice.label, choice.besoin || null, choice.ajout || null, choice.effetNarratif || ""].map(quote).join(",") + ")");
          count++;
        }
      }
      for (const [sceneId, scene] of Object.entries(history.scenes)) if (scene.illustration) statements.push("INSERT INTO illustrations VALUES(" + [sceneId, scene.illustration.src, scene.illustration.alt].map(quote).join(",") + ")");
      for (const object of history.objets || []) statements.push("INSERT INTO objets VALUES(" + quote(object) + ")");
      statements.push("COMMIT");
      await rpc("ideSQL", id, "histoire.sqlite", statements.join(";"));
      const templates = await (await fetch(new URL("templates.json", document.baseURI))).json(), encode = (text) => new TextEncoder().encode(text);
      await rpc("restoreFiles", id, [["histoire-sql.php", encode(templates.migrationLoader)], ["public/jeu-sql.php", encode(code.replace(source, "$histoire = require '../histoire-sql.php';"))]]);
      return { database: "data/histoire.sqlite", scenes: Object.keys(history.scenes).length, choices: count };
    },
    async coherence(id, project2) {
      let history;
      try {
        history = JSON.parse(await rpc("ideRead", id, "histoire.json"));
      } catch {
      }
      return import_coherence.default.coherence(project2, history);
    },
    async finishClose() {
      await codeWindows.methods.closeAll();
      for (const url of urls) URL.revokeObjectURL(url);
      return true;
    }
  };
  window.desktop = Object.fromEntries(Object.entries(implementations).map(([name, fn]) => [name, async (...args) => {
    try {
      return { ok: true, value: await fn(...args) };
    } catch (error) {
      return { ok: false, error: error.message };
    }
  }]));
  for (const [name, event] of [["onClose", "closing"], ["onEditorFlush", "editor-flush"], ["onEditorClosed", "editor-closed"], ["onEditorSaveError", "editor-save-error"], ["onEditorOptions", "editor-options"]]) window.desktop[name] = on(event);
  window.DeclicBrowser = { rpc, saveBlob, version: "1.2.1", getPreview: () => activePreview };
  navigator.serviceWorker?.addEventListener("message", async (event) => {
    if (event.data?.type !== "declic-php-request" || !event.ports[0]) return;
    try {
      event.ports[0].postMessage({ ok: true, value: await rpc("request", event.data.request) });
    } catch (error) {
      event.ports[0].postMessage({ ok: false, error: error.message });
    }
  });
  window.addEventListener("DOMContentLoaded", () => {
    installFolderImport();
    const bar = document.createElement("div");
    bar.className = "browser-mobile-bar";
    bar.innerHTML = '<button id="mobileMenuButton" aria-controls="mobileNavigation" aria-expanded="false">Menu du parcours</button><strong>D\xE9clic Web</strong>';
    document.body.prepend(bar);
    const sidebar = document.querySelector(".sidebar"), workspace = document.querySelector(".workspace");
    sidebar.id = "mobileNavigation";
    const close = document.createElement("button");
    close.id = "mobileMenuClose";
    close.textContent = "Revenir \xE0 mon atelier";
    sidebar.prepend(close);
    const menu = bar.querySelector("button");
    function openNavigation(on2, focus = true) {
      sidebar.classList.toggle("mobile-open", on2);
      menu.setAttribute("aria-expanded", String(on2));
      workspace.inert = innerWidth <= 800 && on2;
      sidebar.inert = innerWidth <= 800 && !on2;
      if (focus && innerWidth <= 800) {
        if (on2) close.focus();
        else menu.focus();
      }
    }
    menu.onclick = () => openNavigation(!sidebar.classList.contains("mobile-open"));
    close.onclick = () => openNavigation(false);
    sidebar.addEventListener("click", (event) => {
      if (event.target.closest("nav button")) openNavigation(false);
    });
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && sidebar.classList.contains("mobile-open")) openNavigation(false);
    });
    openNavigation(false, false);
    window.addEventListener("resize", () => openNavigation(innerWidth <= 800 && sidebar.classList.contains("mobile-open"), false));
    const status = document.createElement("p");
    status.id = "browserStorageStatus";
    status.setAttribute("role", "status");
    status.textContent = "Pr\xE9paration du mode hors ligne\u2026";
    document.body.append(status);
    serviceWorker().then(() => {
      status.textContent = "Pr\xEAt hors ligne \xB7 travail conserv\xE9 dans ce navigateur. Emporte ton ZIP pour changer de poste.";
      setTimeout(() => status.hidden = true, 15e3);
    }).catch((error) => {
      status.textContent = error.message;
    });
  });
})();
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

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
