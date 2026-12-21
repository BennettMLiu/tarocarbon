let r;
var d = (o) => {
    if (!r) {
        const n = o.forwardRef(({color: s = "currentColor", size: t = 24, ...e}, i) => {
            return o.createElement("svg", {ref: i, xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: s, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...e}, o.createElement("polygon", {points: "13 19 22 12 13 5 13 19"}), o.createElement("polygon", {points: "2 19 11 12 2 5 2 19"}));
        });
        n.displayName = "FastForward",r = n;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, d as default };