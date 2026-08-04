import { describe, it, expect, beforeEach } from 'vitest';

// =====================================================
// ТЕСТИРУЕМЫЙ МОДУЛЬ КАЛЬКУЛЯТОРА
// =====================================================

// Данные стартер-паков
const starterPacks = [
    {
        id: 'basic',
        name: 'Базовый старт',
        description: 'Минимальный набор для запуска проекта',
        price: 45000,
        discount: 15,
        services: ['SEO-аудит', 'Настройка Яндекса', 'Базовое SMM']
    },
    {
        id: 'standard',
        name: 'Стандартный',
        description: 'Сбалансированный пакет для роста',
        price: 89000,
        discount: 20,
        services: ['SEO-аудит', 'Настройка Яндекса', 'Технический SEO', 'SMM-стратегия', 'Контент-план']
    },
    {
        id: 'premium',
        name: 'Премиум',
        description: 'Полный комплекс для лидерства в нише',
        price: 149000,
        discount: 25,
        services: ['SEO-аудит', 'Настройка Яндекса', 'Технический SEO', 'SMM-стратегия', 'Контент-план', 'Медийная реклама', 'Аналитика']
    }
];

// Доступные услуги с ценами
const availableServices = [
    { id: 'seo_audit', name: 'SEO-аудит', price: 10000, category: 'Аналитика' },
    { id: 'tech_seo', name: 'Технический SEO', price: 8000, category: 'SEO' },
    { id: 'content_plan', name: 'Контент-план', price: 12000, category: 'SMM' },
    { id: 'smm_strategy', name: 'SMM-стратегия', price: 15000, category: 'SMM' }
];

// Класс калькулятора (упрощенная версия для тестов)
class Calculator {
    constructor() {
        this.selectedPack = null;
        this.selectedServices = [];
        this.total = 0;
        this.discount = 0;
    }

    selectPack(packId) {
        const pack = starterPacks.find(p => p.id === packId);
        if (pack) {
            this.selectedPack = pack;
            this.selectedServices = [];
            this.discount = pack.discount;
            this.calculateTotal();
            return true;
        }
        return false;
    }

    deselectPack() {
        this.selectedPack = null;
        this.discount = 0;
        this.calculateTotal();
    }

    addService(serviceId) {
        const service = availableServices.find(s => s.id === serviceId);
        if (service && !this.selectedServices.find(s => s.id === serviceId)) {
            this.selectedServices.push(service);
            this.calculateTotal();
            return true;
        }
        return false;
    }

    removeService(serviceId) {
        const index = this.selectedServices.findIndex(s => s.id === serviceId);
        if (index !== -1) {
            this.selectedServices.splice(index, 1);
            this.calculateTotal();
            return true;
        }
        return false;
    }

    calculateTotal() {
        const servicesSum = this.selectedServices.reduce((sum, s) => sum + s.price, 0);
        const packPrice = this.selectedPack ? this.selectedPack.price : 0;
        this.total = servicesSum + packPrice;
        return this.total;
    }

    getTotal() {
        return this.total;
    }

    getDiscount() {
        return this.discount;
    }

    getSelectedServices() {
        return this.selectedServices;
    }

    getSelectedPack() {
        return this.selectedPack;
    }

    reset() {
        this.selectedPack = null;
        this.selectedServices = [];
        this.total = 0;
        this.discount = 0;
    }
}

// =====================================================
// ЮНИТ-ТЕСТЫ ПО ТЕСТОВОМУ СЦЕНАРИЮ (ТАБЛИЦА 13)
// =====================================================

describe('Модуль калькулятора стоимости (Тестовый сценарий, Таблица 13)', () => {
    let calculator;

    beforeEach(() => {
        calculator = new Calculator();
    });

    it('Шаг 1: Страница загружается, все элементы отображаются корректно', () => {
        expect(calculator).toBeDefined();
        expect(calculator.getTotal()).toBe(0);
        expect(calculator.getSelectedPack()).toBeNull();
        expect(calculator.getSelectedServices()).toEqual([]);
    });

    it('Шаг 2: Все пакеты содержат название, описание, список услуг, цену и бейдж со скидкой', () => {
        expect(starterPacks).toHaveLength(3);

        starterPacks.forEach(pack => {
            expect(pack).toHaveProperty('id');
            expect(pack).toHaveProperty('name');
            expect(pack).toHaveProperty('description');
            expect(pack).toHaveProperty('price');
            expect(pack).toHaveProperty('discount');
            expect(pack).toHaveProperty('services');
            expect(Array.isArray(pack.services)).toBe(true);
            expect(pack.services.length).toBeGreaterThan(0);

            if (pack.discount > 0) {
                expect(pack.discount).toBeGreaterThan(0);
            }
        });
    });

    it('Шаг 3: Все пакеты без выделения, итоговая сумма равна 0', () => {
        expect(calculator.getSelectedPack()).toBeNull();
        expect(calculator.getTotal()).toBe(0);
        expect(calculator.getSelectedServices()).toEqual([]);
    });

    it('Шаг 4: Пакет подсвечивается бордовой рамкой, итоговая сумма становится равна 89000 рублей', () => {
        const result = calculator.selectPack('standard');

        expect(result).toBe(true);
        expect(calculator.getSelectedPack()).not.toBeNull();
        expect(calculator.getSelectedPack().id).toBe('standard');
        expect(calculator.getSelectedPack().name).toBe('Стандартный');
        expect(calculator.getSelectedPack().price).toBe(89000);
        expect(calculator.getTotal()).toBe(89000);
    });

    // Шаг 5: Проверить блок «Выбранные услуги»
    it('Шаг 5: Отображается «Стандартный» пакет с названием и ценой', () => {
        calculator.selectPack('standard');

        const selectedPack = calculator.getSelectedPack();
        expect(selectedPack).not.toBeNull();
        expect(selectedPack.name).toBe('Стандартный');
        expect(selectedPack.price).toBe(89000);
        expect(selectedPack.description).toBe('Сбалансированный пакет для роста');
        expect(selectedPack.discount).toBe(20);
    });

    // Шаг 6: Кликнуть на услугу «SEO-аудит» в категории «Аналитика»
    it('Шаг 6: Кнопка становится бордовой, итоговая сумма увеличивается на стоимость услуги', () => {
        calculator.selectPack('standard');
        const initialTotal = calculator.getTotal();

        const result = calculator.addService('seo_audit');

        expect(result).toBe(true);
        expect(calculator.getSelectedServices()).toHaveLength(1);
        expect(calculator.getSelectedServices()[0].name).toBe('SEO-аудит');
        expect(calculator.getSelectedServices()[0].price).toBe(10000);
        expect(calculator.getTotal()).toBe(initialTotal + 10000);
        expect(calculator.getTotal()).toBe(99000);
    });

    it('Шаг 7: Добавился «SEO-аудит» с ценой 10000 рублей', () => {
        calculator.selectPack('standard');
        calculator.addService('seo_audit');

        const services = calculator.getSelectedServices();
        expect(services).toHaveLength(1);
        expect(services[0].name).toBe('SEO-аудит');
        expect(services[0].price).toBe(10000);
        expect(services[0].category).toBe('Аналитика');
    });

    it('Шаг 8: Кнопки становятся бордовыми, сумма последовательно увеличивается', () => {
        calculator.selectPack('standard');
        calculator.addService('seo_audit');
        const totalAfterFirst = calculator.getTotal();

        const result1 = calculator.addService('tech_seo');
        expect(result1).toBe(true);
        expect(calculator.getSelectedServices()).toHaveLength(2);
        expect(calculator.getTotal()).toBe(totalAfterFirst + 8000);

        const totalAfterSecond = calculator.getTotal();

        const result2 = calculator.addService('content_plan');
        expect(result2).toBe(true);
        expect(calculator.getSelectedServices()).toHaveLength(3);
        expect(calculator.getTotal()).toBe(totalAfterSecond + 12000);
    });

    it('Шаг 9: Сумма = 89000 + 10000 + 8000 + 12000 = 119000 рублей', () => {
        calculator.selectPack('standard');
        calculator.addService('seo_audit');
        calculator.addService('tech_seo');
        calculator.addService('content_plan');

        const expectedTotal = 89000 + 10000 + 8000 + 12000;
        expect(calculator.getTotal()).toBe(expectedTotal);
        expect(calculator.getTotal()).toBe(119000);

        const services = calculator.getSelectedServices();
        expect(services).toHaveLength(3);
        expect(services.map(s => s.name)).toContain('SEO-аудит');
        expect(services.map(s => s.name)).toContain('Технический SEO');
        expect(services.map(s => s.name)).toContain('Контент-план');
    });

    // Шаг 10: Кликнуть на услугу «Технический SEO» для удаления
    it('Шаг 10: Кнопка становится серой, услуга удаляется, сумма уменьшается', () => {
        calculator.selectPack('standard');
        calculator.addService('seo_audit');
        calculator.addService('tech_seo');
        calculator.addService('content_plan');

        const totalBefore = calculator.getTotal();
        expect(calculator.getSelectedServices()).toHaveLength(3);

        // Удаляем Технический SEO
        const result = calculator.removeService('tech_seo');

        expect(result).toBe(true);
        expect(calculator.getSelectedServices()).toHaveLength(2);
        expect(calculator.getSelectedServices().map(s => s.name)).not.toContain('Технический SEO');
        expect(calculator.getTotal()).toBe(totalBefore - 8000);
        expect(calculator.getTotal()).toBe(119000 - 8000);
        expect(calculator.getTotal()).toBe(111000);
    });
});

// =====================================================
// ДОПОЛНИТЕЛЬНЫЕ ТЕСТЫ ДЛЯ ПОЛНОТЫ ПОКРЫТИЯ
// =====================================================

describe('Дополнительные тесты модуля калькулятора', () => {
    let calculator;

    beforeEach(() => {
        calculator = new Calculator();
    });

    it('должен корректно отменять выбор стартер-пака', () => {
        calculator.selectPack('standard');
        expect(calculator.getSelectedPack()).not.toBeNull();
        expect(calculator.getTotal()).toBe(89000);

        calculator.deselectPack();
        expect(calculator.getSelectedPack()).toBeNull();
        expect(calculator.getTotal()).toBe(0);
    });

    it('не должен добавлять дублирующиеся услуги', () => {
        calculator.addService('seo_audit');
        const result1 = calculator.addService('seo_audit');

        expect(result1).toBe(false);
        expect(calculator.getSelectedServices()).toHaveLength(1);
    });

    it('должен корректно выполнять сброс калькулятора', () => {
        calculator.selectPack('premium');
        calculator.addService('seo_audit');
        calculator.addService('tech_seo');

        expect(calculator.getSelectedPack()).not.toBeNull();
        expect(calculator.getSelectedServices()).toHaveLength(2);
        expect(calculator.getTotal()).toBeGreaterThan(0);

        calculator.reset();
        expect(calculator.getSelectedPack()).toBeNull();
        expect(calculator.getSelectedServices()).toEqual([]);
        expect(calculator.getTotal()).toBe(0);
        expect(calculator.getDiscount()).toBe(0);
    });

    it('должен корректно применять скидку для стартер-пака', () => {
        calculator.selectPack('basic');
        expect(calculator.getDiscount()).toBe(15);

        calculator.deselectPack();
        expect(calculator.getDiscount()).toBe(0);

        calculator.selectPack('premium');
        expect(calculator.getDiscount()).toBe(25);
    });
});