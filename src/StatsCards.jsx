import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function StatsCards({ statsData }) {
  if (!statsData) return null;

  return (
    <div
      className="d-grid gap-3"
      style={{
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gridAutoRows: "150px"
      }}
    >
      {statsData.map((stat, index) => {
        const isTwoRowCard = Boolean(stat.breakdown);

        return (
          <div
            key={index}
            className="card shadow-sm border-0 position-relative"
            style={{
              gridRow: isTwoRowCard ? "span 2" : "span 1"
            }}
          >

            {/* === ICON TOP-RIGHT (ABSOLUTE) === */}
            <div
              className="position-absolute d-flex justify-content-center align-items-center"
              style={{
                top: "12px",
                right: "12px",
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                backgroundColor: stat.bgColor,
              }}
            >
              <i className={`bi ${stat.icon} text-white fs-5`} />
            </div>

            {/* Card Content */}
            <div className="card-body d-flex flex-column justify-content-between">

              {/* Value & Label */}
              <div className="pe-5"> {/* spacing so text will not overlap the icon */}
                <h4 className="fw-bold mb-1">{stat.value}</h4>
                <div className="text-muted small">{stat.label}</div>
              </div>

              {/* Breakdown Section */}
              {isTwoRowCard && (
                <div className="mt-3 pt-2 border-top small text-muted">
                  <div className="d-flex justify-content-between">
                    <span>Regular</span>
                    <strong className="text-dark">{stat.breakdown.regular}</strong>
                  </div>

                  <div className="d-flex justify-content-between">
                    <span>TD</span>
                    <strong className="text-dark">{stat.breakdown.td}</strong>
                  </div>

                  <div className="d-flex justify-content-between">
                    <span>PD</span>
                    <strong className="text-dark">{stat.breakdown.pd}</strong>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
