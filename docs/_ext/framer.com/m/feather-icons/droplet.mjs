let o;
var s = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: n = "currentColor", size: t = 24, ...l}, i) => {
            return r.createElement("svg", {ref: i, xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: n, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("path", {d: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"}));
        });
        e.displayName = "Droplet",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };