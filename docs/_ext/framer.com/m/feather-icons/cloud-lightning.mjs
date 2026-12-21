let n;
var d = (o) => {
    if (!n) {
        const r = o.forwardRef(({color: t = "currentColor", size: i = 24, ...e}, l) => {
            return o.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...e}, o.createElement("path", {d: "M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9"}), o.createElement("polyline", {points: "13 11 9 17 15 17 11 23"}));
        });
        r.displayName = "CloudLightning",n = r;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, d as default };