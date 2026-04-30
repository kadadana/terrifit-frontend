export const getTimeDifference = (date: Date) => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "Now";

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes == 1) return `${diffInMinutes} min ago`
    if (diffInMinutes < 60) return `${diffInMinutes} mins ago`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours == 1) return `${diffInHours} hour ago`
    if (diffInHours < 24) return `${diffInHours} hours ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays == 1) return `${diffInDays} day ago`;
    if (diffInDays < 7) return `${diffInDays} days ago`;

    return date.toLocaleDateString('tr-TR');
};

export const getWeekDays = () => {
        const todayDate = new Date();
        const day = todayDate.getDay();

        const diff = todayDate.getDate() - (day === 0 ? 6 : day - 1);
        const startOfWeek = new Date(todayDate.setDate(diff));
        startOfWeek.setHours(0, 0, 0, 0);

        return Array.from({ length: 7 }).map((_, i) => {
            const date = new Date(startOfWeek);
            date.setDate(startOfWeek.getDate() + i);
            return {
                dayName: date.toLocaleDateString('en-US',
                    { weekday: 'short' }).toUpperCase(),
                dayNumber: date.getDate(),
                fullDate: date,
                dayIndex: i,
                isToday: date.toDateString() === new Date().toDateString()
            };
        });
    };