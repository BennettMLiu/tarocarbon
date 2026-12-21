let n;
var s = (o) => {
    if (!n) {
        const r = o.forwardRef(({color: e = "currentColor", size: i = 24, ...l}, p) => {
            return o.createElement("svg", {ref: p, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, o.createElement("polygon", {points: "12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"}), o.createElement("line", {x1: "12", y1: "22", x2: "12", y2: "15.5"}), o.createElement("polyline", {points: "22 8.5 12 15.5 2 8.5"}), o.createElement("polyline", {points: "2 15.5 12 8.5 22 15.5"}), o.createElement("line", {x1: "12", y1: "2", x2: "12", y2: "8.5"}));
        });
        r.displayName = "Codepen",n = r;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };