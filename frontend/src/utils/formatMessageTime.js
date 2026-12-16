import moment from 'moment';

export const formatMessageTime = (date) => {
    const messageTime = moment(date);

    if (moment().diff(messageTime, 'minutes') < 1) {
        return 'just now';
    }

    return messageTime.format('h:mm a');
};