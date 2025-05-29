import React from "react";

type Label = {
  text: string;
  color: string;
};

type CardProps = {
  title: string;
  address: string;
  labels?: Label[];
  actions?: React.ReactNode[];
  "data-testid"?: string;
};

const Card: React.FC<CardProps> = ({
  title,
  address,
  labels = [],
  actions = [],
  "data-testid": dataTestId,
}) => {
  return (
    <div
      className="flex justify-between border-2 border-gray-300 rounded-xl p-4 shadow-sm w-full"
      data-testid={dataTestId}
    >
      <div>
        <h2 className="text-xl font-semibold" data-testid="station-card-title">{title}</h2>
        <p className="text-gray-600" data-testid="station-card-address">{address}</p>
        <div className="flex gap-2 mt-2 flex-wrap">
          {labels.map((label, idx) => (
            <span
              key={idx}
              className={`px-3 py-1 rounded-full text-sm font-medium ${label.color}`}
              data-testid={`station-card-${label.text.toLowerCase()}`}
            >
              {label.text}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {actions.map((action, idx) => (
          <div key={idx}>{action}</div>
        ))}
      </div>
    </div>
  );
};

export default Card;
