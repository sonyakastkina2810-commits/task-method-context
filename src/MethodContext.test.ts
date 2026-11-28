import { EventEmitter } from './EventEmitter';

export const obj = {
    count: 0,

    handleClick() {
        obj.count += 1;
    },

    subscribe() {
        EventEmitter.on('click', obj.handleClick);
    },

    unsubscribe() {
        EventEmitter.off('click', obj.handleClick);
    },
};

export const obj1 = {
    first(...args) {
        this.second(...[...args].reverse());
    },

    second(...args) {
        // оставьте исходное тело, если оно было
    },
};