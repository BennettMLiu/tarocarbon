let o;
var s = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: t = "currentColor", size: l = 24, ...e}, i) => {
            return r.createElement("svg", {ref: i, xmlns: "http://www.w3.org/2000/svg", width: l, height: l, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...e}, r.createElement("circle", {cx: "12", cy: "12", r: "7"}), r.createElement("polyline", {points: "12 9 12 12 13.5 13.5"}), r.createElement("path", {d: "M16.51 17.35l-.35 3.83a2 2 0 0 1-2 1.82H9.83a2 2 0 0 1-2-1.82l-.35-3.83m.01-10.7l.35-3.83A2 2 0 0 1 9.83 1h4.35a2 2 0 0 1 2 1.82l.35 3.83"}));
        });
        n.displayName = "Watch",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };