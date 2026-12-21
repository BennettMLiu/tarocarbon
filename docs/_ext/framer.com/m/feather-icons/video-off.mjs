let r;
var f = (o) => {
    if (!r) {
        const e = o.forwardRef(({color: i = "currentColor", size: n = 24, ...t}, d) => {
            return o.createElement("svg", {ref: d, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, o.createElement("path", {d: "M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2m5.66 0H14a2 2 0 0 1 2 2v3.34l1 1L23 7v10"}), o.createElement("line", {x1: "1", y1: "1", x2: "23", y2: "23"}));
        });
        e.displayName = "VideoOff",r = e;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, f as default };