let n;
var e = (o) => {
    if (!n) {
        const i = o.forwardRef(({color: l = "currentColor", size: r = 24, ...p}, s) => {
            return o.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: r, height: r, viewBox: "0 0 24 24", fill: "none", stroke: l, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...p}, o.createElement("polyline", {points: "5 9 2 12 5 15"}), o.createElement("polyline", {points: "9 5 12 2 15 5"}), o.createElement("polyline", {points: "15 19 12 22 9 19"}), o.createElement("polyline", {points: "19 9 22 12 19 15"}), o.createElement("line", {x1: "2", y1: "12", x2: "22", y2: "12"}), o.createElement("line", {x1: "12", y1: "2", x2: "12", y2: "22"}));
        });
        i.displayName = "Move",n = i;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, e as default };