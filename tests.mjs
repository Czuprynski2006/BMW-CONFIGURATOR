import assert from 'node:assert/strict';
import state from './state.js';
import * as C from './config.js';
const price = () => state.getTotalPrice();
assert.equal(price(),650000);
state.updatePaint(C.PAINT_COLORS[1]); assert.equal(price(),655000);
state.undo(); assert.equal(price(),650000);
state.redo(); assert.equal(price(),655000);
state.toggleBodyKit(C.BODY_KITS[1]); assert.equal(price(),660000);
state.undo(); assert.equal(price(),655000); assert.equal(state.getState().bodyKits.size,0);
state.redo(); assert.equal(price(),660000); assert.equal(state.getState().bodyKits.size,1);
state.toggleBodyKit(C.BODY_KITS[1]); assert.equal(price(),655000);
state.toggleCarbonPart(C.CARBON_PARTS[0]); assert.equal(price(),657000);
state.toggleCarbonPart(C.CARBON_PARTS[0]); assert.equal(price(),655000);
for (const preset of C.PRESETS) {
  state.applyPreset(preset);
  assert.ok(Number.isFinite(price()));
  assert.ok(Number.isFinite(state.getPerformanceStats().horsepower));
}
state.updatePaint({name:'Custom Color',hex:'#ab1234',price:12000,type:'custom'});
state.toggleBodyKit(C.BODY_KITS[2]);
const saved=state.exportConfiguration(); const savedPrice=price();
state.setState(state.getDefaultState());
state.importConfiguration(JSON.parse(JSON.stringify(saved)));
assert.equal(price(),savedPrice); assert.equal(state.getState().paint.hex,'#ab1234');
assert.equal(state.getState().bodyKits.size,1); assert.equal(state.getState().exhaustSystem.name,saved.exhaustSystem.name);
state.importConfiguration({version:'bad',paint:{hex:'bad'},bodyKits:{}}); assert.equal(price(),650000);
console.log('PASS: prices, history, body and carbon parts, all presets, performance, JSON import/export, invalid config fallback');
