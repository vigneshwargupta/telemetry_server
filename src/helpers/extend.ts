declare global {

   interface Number {
      toDeg(): number;
      toRad(): number;
      toKilometer(): number;
      toMeter(): number;
      upToDecimal(upTo?: number): number;
   }

   interface String {
      toNumber(): number;
   }
}



Number.prototype.toDeg = function (): number {
   return this * 180 / Math.PI;
};

Number.prototype.toRad = function (): number {
   return this * Math.PI / 180;
};

Number.prototype.toKilometer = function (): number {
   return this / 1000;
};

Number.prototype.toMeter = function (): number {
   return this * 1000;
};

Number.prototype.upToDecimal = function (upTo?: number): number {
   if (!upTo) {
      upTo = 2;
   }
   return parseFloat(this.toFixed(upTo));

};

String.prototype.toNumber = function (): number {
   return parseInt(this);
};


export { };
