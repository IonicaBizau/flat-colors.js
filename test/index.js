// Dependencies
var FlatColors = require("../lib")
  , Assert = require("assert")
  ;

// rgb
it("should support rgb", function (cb) {
    var red = FlatColors(255, 0, 0);
    Assert.deepEqual(red, FlatColors.colors[16]);
    cb();
});

// rgb array
it("should support rbg passed as array", function (cb) {
    var red = FlatColors([255, 0, 0]);
    Assert.deepEqual(red, FlatColors.colors[16]);
    cb();
});

// hex
it("should support hex input", function (cb) {
    var red = FlatColors("#f00");
    Assert.deepEqual(red, FlatColors.colors[16]);
    cb();
});

// colors
it("the colors field should contain the colors", function (cb) {
    Assert.equal(Array.isArray(FlatColors.colors), true);
    cb();
});

// string hash
it("should return the same flat color for the same string", function (cb) {
    var a = FlatColors.fromString("Alice");
    Assert.deepEqual(a, FlatColors.fromString("Alice"));
    Assert.notEqual(FlatColors.colors.indexOf(a), -1);
    Assert.notEqual(FlatColors.colors.indexOf(FlatColors.fromString("")), -1);
    cb();
});
