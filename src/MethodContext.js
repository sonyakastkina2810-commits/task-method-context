import { EventEmitter } from './EventEmitter';

/*
1) В методе subscribe подпишитесь на событие click с помощью EventEmitter.on(eventName, callback).
В обработчике нужно увеличивать значение поля count на 1
2) В методе unsubscribe отпишитесь от события click с помощью EventEmitter.off(eventName, callback).
В качестве callback нужно передавать тот же самый обработчик, который был передан при подписке.
 */
export const obj = {
    count: 0,

    // Один и тот же обработчик для on и off.
    // Стрелочная функция запоминает this, поэтому count увеличивается именно у obj.
    handler: null as null | (() => void),

    subscribe() {
        if (!this.handler) {
            this.handler = () => {
                this.count++;
            };
        }

        EventEmitter.on('click', this.handler);
    },

    unsubscribe() {
        if (this.handler) {
            EventEmitter.off('click', this.handler);
        }
    },
};

/*
Сделайте так, чтобы метод first вызывал метод second со своими аргументами, но в обратном порядке:

obj1.first(1, 2, 3);
// Внутренний вызов должен быть равносилен obj1.second(3, 2, 1)
 */
export const obj1 = {
    first(...args: number[]) {
        // Вызов именно через this, чтобы jest.spyOn(obj1, 'second') его перехватил.
        // [...args] копирует массив, чтобы reverse не менял исходные аргументы.
        this.second(...[...args].reverse());
    },

    second(..._args: number[]) {
        // здесь ничего писать не нужно
    },
};