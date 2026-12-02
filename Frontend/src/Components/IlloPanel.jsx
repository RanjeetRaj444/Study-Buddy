const IlloPanel = ({ icon: Icon, gradient, size = 72, className = "illoPanel" }) => (
  <div className={className} style={{ background: gradient }}>
    <Icon size={size} />
  </div>
);

export default IlloPanel;
