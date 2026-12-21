let r;
var s = (o) => {
    if (!r) {
        const e = o.forwardRef(({color: t = "currentColor", size: n = 24, ...i}, l) => {
            return o.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, o.createElement("polygon", {points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"}));
        });
        e.displayName = "Filter",r = e;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };