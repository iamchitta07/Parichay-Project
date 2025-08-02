import { RiCheckboxCircleFill, RiCloseCircleLine } from "@remixicon/react";

const statusStyles = {
  base: {
    display: "flex",
    alignItems: "center",
    borderRadius: "24px",
    padding: "12px 20px 12px 12px",
    color: "#222",
    fontFamily: "inherit",
    fontSize: "16px",
    boxShadow: "0 2px 8px #00000010",
    width: "fit-content",
    minWidth: "340px",
    position: "relative",
    background: "linear-gradient(90deg, #fff 70%, VAR_BG 100%)",
  },
  iconWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#fff",
    width: "32px",
    height: "32px",
    marginRight: "12px",
  },
};

const variants = {
  success: {
    bgColor: "#eafff4",
    gradient: "#6CFFAB",
    icon: <RiCheckboxCircleFill color="#1A7F37" size={30} />,
    text: "Congratulation! You have selected the right option.",
  },
  error: {
    bgColor: "#fff0f4",
    gradient: "#FF6C8C",
    icon: <RiCloseCircleLine color="#FF6C8C" size={30} />,
    text: "Oops! You have selected the right option.",
  },
};

const StatusBar = ({ type = "success" }) => {
  const v = variants[type];
  return (
    <div
      style={{
        ...statusStyles.base,
        background: `linear-gradient(90deg, #fff 40%, ${v.gradient} 130%)`,
      }}
    >
      <span
        style={{
          ...statusStyles.iconWrapper
        }}
      >
        {v.icon}
      </span>
      <span className="text-xl font-semibold">{v.text}</span>
    </div>
  );
};

export default StatusBar;
