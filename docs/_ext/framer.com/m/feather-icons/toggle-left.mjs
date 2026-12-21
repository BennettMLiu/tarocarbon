let e;
var l = (r) => {
    if (!e) {
        const o = r.forwardRef(({color: n = "currentColor", size: t = 24, ...i}, g) => {
            return r.createElement("svg", {ref: g, xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: n, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("rect", {x: "1", y: "5", width: "22", height: "14", rx: "7", ry: "7"}), r.createElement("circle", {cx: "8", cy: "12", r: "3"}));
        });
        o.displayName = "ToggleLeft",e = o;
    }
    return e;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };