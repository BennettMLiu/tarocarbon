let o;
var h = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: i = "currentColor", size: t = 24, ...n}, g) => {
            return r.createElement("svg", {ref: g, xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...n}, r.createElement("rect", {x: "1", y: "5", width: "22", height: "14", rx: "7", ry: "7"}), r.createElement("circle", {cx: "16", cy: "12", r: "3"}));
        });
        e.displayName = "ToggleRight",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, h as default };