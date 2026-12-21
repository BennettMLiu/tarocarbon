let r;
var t = (o) => {
    if (!r) {
        const n = o.forwardRef(({color: e = "currentColor", size: l = 24, ...d}, i) => {
            return o.createElement("svg", {ref: i, xmlns: "http://www.w3.org/2000/svg", width: l, height: l, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...d}, o.createElement("path", {d: "M12 19l7-7 3 3-7 7-3-3z"}), o.createElement("path", {d: "M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"}), o.createElement("path", {d: "M2 2l7.586 7.586"}), o.createElement("circle", {cx: "11", cy: "11", r: "2"}));
        });
        n.displayName = "PenTool",r = n;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, t as default };