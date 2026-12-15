// Standalone Car Rental Dataset — Editorial 0px Design with Real Photos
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
      unitWord: 'сутки',
      unitForms: ['сутки', 'суток', 'суток'],
      checkinRules: 'Для выдачи понадобятся паспорт и права (стаж от 2 лет). Автомобиль подаётся чистым и с полным баком.',
      categories: [
        { id: 'all', label: 'Весь автопарк' },
        { id: 'comfort', label: 'Комфорт' },
        { id: 'business', label: 'Бизнес' },
        { id: 'suv', label: 'Кроссоверы 4WD' },
        { id: 'premium', label: 'Кабриолет' }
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
          capacity: 5,
          pricePerUnit: 3400,
          metaLine: 'АКПП · 1.6 л · 6.5 л/100 км · CarPlay и климат',
          image: 'car1.jpg',
          active: true
        },
        {
          id: 'c_camry',
          name: 'Toyota Camry 2.5 AT (2023)',
          category: 'business',
          capacity: 5,
          pricePerUnit: 5800,
          metaLine: 'АКПП · 2.5 л · кожаный салон · камера 360°',
          image: 'car2.jpg',
          active: true
        },
        {
          id: 'c_monjaro',
          name: 'Geely Monjaro Flagship 4WD (2024)',
          category: 'suv',
          capacity: 5,
          pricePerUnit: 7900,
          metaLine: 'Полный привод · 238 л.с. · панорамная крыша',
          image: 'car3.jpg',
          active: true
        },
        {
          id: 'c_bmw',
          name: 'BMW 420i Cabrio M-Sport',
          category: 'premium',
          capacity: 4,
          pricePerUnit: 14500,
          metaLine: 'АКПП · складная крыша · M-пакет · Harman Kardon',
          image: 'car4.jpg',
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
          managerNote: 'Выдан с полным баком',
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
        }
      ]
    }
  };
})();
