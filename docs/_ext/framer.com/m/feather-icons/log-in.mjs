let n;
var s = (o) => {
    if (!n) {
        const r = o.forwardRef(({color: i = "currentColor", size: e = 24, ...t}, l) => {
            return o.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, o.createElement("path", {d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"}), o.createElement("polyline", {points: "10 17 15 12 10 7"}), o.createElement("line", {x1: "15", y1: "12", x2: "3", y2: "12"}));
        });
        r.displayName = "LogIn",n = r;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };