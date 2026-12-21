let n;
var h = (r) => {
    if (!n) {
        const o = r.forwardRef(({color: e = "currentColor", size: i = 24, ...t}, d) => {
            return r.createElement("svg", {ref: d, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("path", {d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"}), r.createElement("rect", {x: "2", y: "9", width: "4", height: "12"}), r.createElement("circle", {cx: "4", cy: "4", r: "2"}));
        });
        o.displayName = "Linkedin",n = o;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, h as default };