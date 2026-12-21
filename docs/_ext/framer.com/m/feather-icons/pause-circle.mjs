let e;
var t = (r) => {
    if (!e) {
        const o = r.forwardRef(({color: i = "currentColor", size: n = 24, ...l}, s) => {
            return r.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("circle", {cx: "12", cy: "12", r: "10"}), r.createElement("line", {x1: "10", y1: "15", x2: "10", y2: "9"}), r.createElement("line", {x1: "14", y1: "15", x2: "14", y2: "9"}));
        });
        o.displayName = "PauseCircle",e = o;
    }
    return e;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, t as default };