// Standalone Car Rental Platform Dataset (6 vehicles across Comfort, SUV 4WD, Business, Premium/Cabrio)
(function () {
  function addDays(offset) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return d.toISOString().slice(0, 10);
  }

  window.FLAGSHIP_PRESETS = {
    auto: {
      id: 'auto',
      label: 'Прокат авто',
      siteTitle: 'Онлайн-прокат автомобилей без водителя',
      siteSubtitle: 'Выберите даты получения и возврата — система проверит свободные машины по базе автопарка и сразу рассчитает стоимость',
      unitWord: 'сутки',
      unitWordPlural: 'суток',
      guestLabel: 'Водителей',
      checkinLabel: 'Получение авто',
      checkoutLabel: 'Возврат авто',
      checkinRules: 'Для выдачи понадобятся паспорт и водительское удостоверение (стаж от 2 лет). Автомобиль подаётся чистым и с полным баком.',
      categories: [
        { id: 'all', label: 'Весь автопарк' },
        { id: 'comfort', label: 'Комфорт' },
        { id: 'suv', label: 'Кроссоверы 4WD' },
        { id: 'business', label: 'Бизнес-класс' },
        { id: 'premium', label: 'Премиум / Кабрио' }
      ],
      addons: [
        { id: 'airport', name: 'Подача в аэропорт к рейсу', desc: 'Менеджер встретит у выхода из терминала с ключами', price: 1500 },
        { id: 'kasko', name: 'Полное КАСКО без франшизы', desc: 'Аренда без риска залога и лишних переживаний', price: 2400 },
        { id: 'unlim', name: 'Безлимитный пробег', desc: 'Снятие суточного лимита 300 км на весь срок', price: 1800 },
        { id: 'child', name: 'Детское кресло / бустер', desc: 'Установим заранее под возраст ребёнка', price: 600 }
      ],
      units: [
        {
          id: 'c_polo',
          name: 'Volkswagen Polo AT (2023)',
          category: 'comfort',
          categoryLabel: 'Комфорт',
          capacity: 5,
          pricePerUnit: 3400,
          areaInfo: 'АКПП • 1.6 л • 6.5 л/100 км • без залога с КАСКО',
          accent: '#334155',
          features: ['Автомат', 'Кондиционер', 'CarPlay / Bluetooth', 'Вместительный багажник'],
          description: 'Надёжный и экономичный автомобиль на каждый день. Отлично подходит для деловых поездок и города.',
          active: true
        },
        {
          id: 'c_camry',
          name: 'Toyota Camry 2.5 AT (2023)',
          category: 'business',
          categoryLabel: 'Бизнес-седан',
          capacity: 5,
          pricePerUnit: 5800,
          areaInfo: 'АКПП • 2.5 л • кожа • камера 360°',
          accent: '#1e293b',
          features: ['Кожаный салон', 'Подогрев всех сидений', 'Климат 2 зоны', 'Круиз-контроль'],
          description: 'Комфортный бизнес-седан для трассы и встреч. Свежий год выпуска, минимальный пробег.',
          active: true
        },
        {
          id: 'c_monjaro',
          name: 'Geely Monjaro Flagship 4WD (2024)',
          category: 'suv',
          categoryLabel: 'Кроссовер 4WD',
          capacity: 5,
          pricePerUnit: 7900,
          areaInfo: 'Полный привод • 238 л.с. • панорамная крыша',
          accent: '#2563eb',
          features: ['Полный привод', 'Панорама', 'Вентиляция сидений', 'Адаптивный круиз'],
          description: 'Флагманский полноприводный кроссовер для горных дорог, семейных поездок и дальних маршрутов.',
          active: true
        },
        {
          id: 'c_lixiang',
          name: 'Li Auto L7 Max Гибрид 4WD (2024)',
          category: 'suv',
          categoryLabel: 'Премиум кроссовер',
          capacity: 5,
          pricePerUnit: 13500,
          areaInfo: 'Пневмоподвеска • 449 л.с. • массаж сидений',
          accent: '#0f172a',
          features: ['Пневмоподвеска', 'Массаж и оттоманка', 'Потолочный экран', 'Запас хода 1100 км'],
          description: 'Максимальный комфорт бизнес-джета на колёсах. Тихий ход, идеальная шумоизоляция.',
          active: true
        },
        {
          id: 'c_bmw',
          name: 'BMW 420i Cabrio M-Sport',
          category: 'premium',
          categoryLabel: 'Кабриолет',
          capacity: 4,
          pricePerUnit: 14500,
          areaInfo: 'АКПП • складная крыша • M-пакет',
          accent: '#1d4ed8',
          features: ['Откидная крыша', 'Harman Kardon', 'Спорт-сиденья', 'Яркий цвет'],
          description: 'Стильный кабриолет для побережья, выходных и фотосессий. Быстрая подача по адресу.',
          active: true
        },
        {
          id: 'c_eclass',
          name: 'Mercedes-Benz E200 AMG Line',
          category: 'business',
          categoryLabel: 'Бизнес / Премиум',
          capacity: 5,
          pricePerUnit: 11900,
          areaInfo: 'АКПП • AMG-пакет • Burmester • подсветка салона',
          accent: '#0f172a',
          features: ['AMG-обвес', 'Аудио Burmester', 'Доводчики дверей', 'Идеальное состояние'],
          description: 'Представительский седан для деловых визитов, трансферов и особых событий.',
          active: true
        }
      ],
      initialBookings: [
        {
          id: 'a_201',
          code: 'AR-3012',
          unitId: 'c_monjaro',
          unitName: 'Geely Monjaro Flagship 4WD (2024)',
          startDate: addDays(1),
          endDate: addDays(4),
          guests: 1,
          addons: [{ id: 'airport', name: 'Подача в аэропорт к рейсу', price: 1500 }],
          baseTotal: 23700,
          addonsTotal: 1500,
          discountAmount: 2370,
          totalPrice: 22830,
          prepaymentPaid: true,
          status: 'confirmed',
          clientName: 'Игорь Смирнов',
          clientPhone: '+7 (918) 334-12-88',
          clientComment: 'Рейс SU-1124, прилёт в 14:20',
          managerNote: 'Права проверены, авто на мойке',
          createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: 'a_202',
          code: 'AR-4418',
          unitId: 'c_bmw',
          unitName: 'BMW 420i Cabrio M-Sport',
          startDate: addDays(0),
          endDate: addDays(2),
          guests: 1,
          addons: [{ id: 'kasko', name: 'Полное КАСКО без франшизы', price: 2400 }],
          baseTotal: 29000,
          addonsTotal: 2400,
          discountAmount: 0,
          totalPrice: 31400,
          prepaymentPaid: true,
          status: 'active',
          clientName: 'Артём Киселёв',
          clientPhone: '+7 (999) 510-77-01',
          clientComment: 'Подача к отелю в центре',
          managerNote: 'Выдан с полным баком, акт подписан',
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
        },
        {
          id: 'a_203',
          code: 'AR-5591',
          unitId: 'c_camry',
          unitName: 'Toyota Camry 2.5 AT (2023)',
          startDate: addDays(2),
          endDate: addDays(5),
          guests: 1,
          addons: [],
          baseTotal: 17400,
          addonsTotal: 0,
          discountAmount: 1740,
          totalPrice: 15660,
          prepaymentPaid: false,
          status: 'new',
          clientName: 'Олег Тарасов',
          clientPhone: '+7 (921) 800-44-19',
          clientComment: 'Заберу из офиса в 11:00',
          managerNote: '',
          createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
        },
        {
          id: 'a_204',
          code: 'AR-6109',
          unitId: 'c_polo',
          unitName: 'Volkswagen Polo AT (2023)',
          startDate: addDays(3),
          endDate: addDays(7),
          guests: 2,
          addons: [{ id: 'child', name: 'Детское кресло / бустер', price: 600 }],
          baseTotal: 13600,
          addonsTotal: 600,
          discountAmount: 1360,
          totalPrice: 12840,
          prepaymentPaid: false,
          status: 'pending',
          clientName: 'Анна Кузнецова',
          clientPhone: '+7 (912) 604-88-31',
          clientComment: 'Кресло на 4 года',
          managerNote: 'Отправлена ссылка на предоплату',
          createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
        }
      ]
    }
  };
})();
