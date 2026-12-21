let r;
var i = (o) => {
    if (!r) {
        const n = o.forwardRef(({color: e = "currentColor", size: t = 24, ...d}, h) => {
            return o.createElement("svg", {ref: h, xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...d}, o.createElement("path", {d: "M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"}), o.createElement("path", {d: "M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"}));
        });
        n.displayName = "Bold",r = n;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, i as default };