let r;
var l = (o) => {
    if (!r) {
        const n = o.forwardRef(({color: e = "currentColor", size: s = 24, ...t}, i) => {
            return o.createElement("svg", {ref: i, xmlns: "http://www.w3.org/2000/svg", width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, o.createElement("circle", {cx: "12", cy: "12", r: "10"}), o.createElement("polygon", {points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"}));
        });
        n.displayName = "Compass",r = n;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };