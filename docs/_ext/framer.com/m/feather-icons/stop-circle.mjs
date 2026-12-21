let o;
var s = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: i = "currentColor", size: t = 24, ...n}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...n}, r.createElement("circle", {cx: "12", cy: "12", r: "10"}), r.createElement("rect", {x: "9", y: "9", width: "6", height: "6"}));
        });
        e.displayName = "StopCircle",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };