import { useLang } from "@/components/LanguageProvider";

export const useDateFormatter = () => {
  const { t } = useLang();

  const getMonths = () => [
    t("formatdate.jan"),
    t("formatdate.feb"),
    t("formatdate.mar"),
    t("formatdate.apr"),
    t("formatdate.may"),
    t("formatdate.jun"),
    t("formatdate.jul"),
    t("formatdate.aug"),
    t("formatdate.sep"),
    t("formatdate.oct"),
    t("formatdate.nov"),
    t("formatdate.dec"),
  ];

  const parseDate = (dateString) => {
    if (!dateString) return null;
    // Tambahkan "Z" supaya diperlakukan sebagai UTC
    return new Date(dateString + "Z");
  };

  const formatDate = (dateString) => {
    const date = parseDate(dateString);
    if (!date) return "-";

    const day = date.toLocaleString(undefined, { day: "numeric" });
    const year = date.toLocaleString(undefined, { year: "numeric" });
    const month = getMonths()[date.getMonth()];

    return `${day} ${month} ${year}`;
  };

  const formatTime = (dateString) => {
    const date = parseDate(dateString);
    if (!date) return "-";

    const hours = date.toLocaleString(undefined, {
      hour: "2-digit",
      hour12: false,
    });
    const minutes = date.toLocaleString(undefined, { minute: "2-digit" });

    return `${hours}:${minutes}`;
  };

  const formatMessageTime = (dateString) => {
    const date = parseDate(dateString);
    if (!date) return "-";

    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();

    const hours = date.toLocaleString(undefined, {
      hour: "2-digit",
      hour12: false,
    });
    const minutes = date.toLocaleString(undefined, { minute: "2-digit" });

    if (isToday) {
      return `${hours}:${minutes}`;
    }

    const day = date.toLocaleString(undefined, { day: "numeric" });
    const month = getMonths()[date.getMonth()];

    return `${day} ${month} ${hours}:${minutes}`;
  };

  const formatFullDate = (dateString) => {
    const date = parseDate(dateString);
    if (!date) return "-";

    const day = date.toLocaleString(undefined, { day: "numeric" });
    const year = date.toLocaleString(undefined, { year: "numeric" });
    const month = getMonths()[date.getMonth()];
    const hours = date.toLocaleString(undefined, {
      hour: "2-digit",
      hour12: false,
    });
    const minutes = date.toLocaleString(undefined, { minute: "2-digit" });

    return `${day} ${month} ${year} ${hours}:${minutes}`;
  };

  const formatRelativeTime = (dateString) => {
    const date = parseDate(dateString);
    if (!date) return "-";

    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInMinutes < 1) return t("timeago.justnow") || "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInDays < 7) return `${diffInDays}d ago`;

    return formatDate(dateString);
  };

  return {
    formatDate,
    formatTime,
    formatMessageTime,
    formatFullDate,
    formatRelativeTime,
  };
};
