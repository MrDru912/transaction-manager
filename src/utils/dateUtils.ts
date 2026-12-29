export const dateToString = (date: Date) => {
    const year = date.getFullYear().toString().padStart(4, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export const dateToLocalDateTimeString = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    const milliseconds = date.getMilliseconds().toString().padStart(3, '0');
    return `${dateToString(date)}T${hours}:${minutes}:${seconds}.${milliseconds}`;
}

// export const javaLocalDateTimeToStringDate = (dateStr: string) => {
//     // const dateStr = "2024-11-30T10:30:00";
//     const [year, month, day] = dateStr.split('T')[0].split('-');
//     const formatted = `${day}.${month}.${year}`;
//     return formatted;
// }
   