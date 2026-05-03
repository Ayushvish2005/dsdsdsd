import userData from "@/config/userData";

const LastUpdated = () => {
  const firstName = userData.personalInfo.name.split(" ")[0];
  const { date, time } = userData.lastUpdated;

  return (
    <p className="text-xs font-normal text-muted-foreground">
      Last updated by {firstName} on {date}, {time}
    </p>
  );
};

export default LastUpdated;
