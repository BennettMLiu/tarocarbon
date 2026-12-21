let o;
var s = (r) => {
    if (!o) {
        const i = r.forwardRef(({color: e = "currentColor", size: n = 24, ...l}, t) => {
            return r.createElement("svg", {ref: t, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("circle", {cx: "12", cy: "12", r: "10"}), r.createElement("polyline", {points: "12 16 16 12 12 8"}), r.createElement("line", {x1: "8", y1: "12", x2: "16", y2: "12"}));
        });
        i.displayName = "ArrowRightCircle",o = i;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };