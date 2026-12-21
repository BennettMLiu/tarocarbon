let r;
var s = (o) => {
    if (!r) {
        const e = o.forwardRef(({color: t = "currentColor", size: n = 24, ...i}, d) => {
            return o.createElement("svg", {ref: d, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, o.createElement("polygon", {points: "23 7 16 12 23 17 23 7"}), o.createElement("rect", {x: "1", y: "5", width: "15", height: "14", rx: "2", ry: "2"}));
        });
        e.displayName = "Video",r = e;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };