let o;
var l = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: t = "currentColor", size: e = 24, ...i}, s) => {
            return r.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("rect", {x: "2", y: "7", width: "20", height: "15", rx: "2", ry: "2"}), r.createElement("polyline", {points: "17 2 12 7 7 2"}));
        });
        n.displayName = "Tv",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };