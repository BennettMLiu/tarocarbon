let r;
var s = (o) => {
    if (!r) {
        const n = o.forwardRef(({color: e = "currentColor", size: t = 24, ...i}, l) => {
            return o.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, o.createElement("path", {d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}), o.createElement("polyline", {points: "16 17 21 12 16 7"}), o.createElement("line", {x1: "21", y1: "12", x2: "9", y2: "12"}));
        });
        n.displayName = "LogOut",r = n;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };