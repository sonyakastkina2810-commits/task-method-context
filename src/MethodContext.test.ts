import { EventEmitter } from './EventEmitter';

export const obj = {
    count: 0,

    // Один и тот же обработчик для подписки и отписки
    handleClick: () => {
        obj.count += 1;
    },

    subscribe() {
        EventEmitter.on('click', this.handleClick);
    },

    unsubscribe() {
        EventEmitter.off('click', this.handleClick);
    },
};

export const obj1 = {
    first(...args) {
        return this.second(...args.reverse());
    },

    second(...args) {
        return args;
    },
};