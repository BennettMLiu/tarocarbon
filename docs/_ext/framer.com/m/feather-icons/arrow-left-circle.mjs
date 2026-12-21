let o;
var s = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: i = "currentColor", size: n = 24, ...l}, t) => {
            return r.createElement("svg", {ref: t, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("circle", {cx: "12", cy: "12", r: "10"}), r.createElement("polyline", {points: "12 8 8 12 12 16"}), r.createElement("line", {x1: "16", y1: "12", x2: "8", y2: "12"}));
        });
        e.displayName = "ArrowLeftCircle",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };