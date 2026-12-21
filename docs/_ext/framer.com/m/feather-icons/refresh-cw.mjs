let r;
var t = (o) => {
    if (!r) {
        const n = o.forwardRef(({color: i = "currentColor", size: e = 24, ...s}, l) => {
            return o.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...s}, o.createElement("polyline", {points: "23 4 23 10 17 10"}), o.createElement("polyline", {points: "1 20 1 14 7 14"}), o.createElement("path", {d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"}));
        });
        n.displayName = "RefreshCw",r = n;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, t as default };