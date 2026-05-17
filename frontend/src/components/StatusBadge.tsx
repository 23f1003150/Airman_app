type Props = {
    status: string;
};


function StatusBadge({ status }: Props) {

    let backgroundColor = "#6b7280";

    if (status === "SCHEDULED") {
        backgroundColor = "#2563eb";
    }

    if (status === "RELEASED") {
        backgroundColor = "#9333ea";
    }

    if (status === "AIRBORNE") {
        backgroundColor = "#16a34a";
    }

    if (status === "LANDED") {
        backgroundColor = "#f59e0b";
    }

    if (status === "TRAINING_APPROVED") {
        backgroundColor = "#15803d";
    }

    if (status === "GROUNDED") {
        backgroundColor = "#dc2626";
    }


    return (

        <span
            style={{
                backgroundColor,
                color: "white",
                padding: "5px 10px",
                borderRadius: "8px",
                fontSize: "14px",
            }}
        >
            {status}
        </span>
    );
}

export default StatusBadge;