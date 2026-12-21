let r;
var s = (o) => {
    if (!r) {
        const t = o.forwardRef(({color: n = "currentColor", size: e = 24, ...i}, l) => {
            return o.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: n, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, o.createElement("polyline", {points: "6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5"}));
        });
        t.displayName = "Bluetooth",r = t;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };