import Sequelize from 'sequelize'

const sequelize = new Sequelize('database','user','password',{
    host: 'localhost',
    dialect: 'sqlite',
    logging: false,
    storage: 'reminder.db'
});

const Reminders = sequelize.define('Reminder',{
    user_id: Sequelize.INTEGER,
    message: Sequelize.STRING,
    remind_at: Sequelize.DATE
})

await Reminders.sync();
console.log('Tabel telah dibuat')