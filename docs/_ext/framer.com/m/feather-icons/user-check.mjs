let o;
var l = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: i = "currentColor", size: n = 24, ...s}, t) => {
            return r.createElement("svg", {ref: t, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...s}, r.createElement("path", {d: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"}), r.createElement("circle", {cx: "8.5", cy: "7", r: "4"}), r.createElement("polyline", {points: "17 11 19 13 23 9"}));
        });
        e.displayName = "UserCheck",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };