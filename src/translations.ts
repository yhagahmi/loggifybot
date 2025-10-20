import { I18n } from "./core/utils/i18n"

const translate = {
    // TestCommand
    "testcmd": {
        ru: "тест ектс",
        en: "adaw testt"
    },

    // SetlangCommand
    "setlang": {
        ru: "Успешно установлен русский язык.",
        en: "Successfully changed to English"
    },
    "base.lang": {
        ru: "россия zov",
        en: "amerima usa deratski ruski"
    },
    "setlang.alr": {
        ru: 'Этот язык уже стоит.',
        en: 'This language already using.'
    },

    // PingCommand
    "ping": {
        ru: "Пинг-понг!",
        en: "Ping-pong!"
    },
    "ping.title": {
        ru: '🏓 Понг!',
        en: '🏓 Pong!'
    },
    "ping.api": {
        ru: 'Задержка API',
        en: 'API delay'
    },
    "ping.wsping": {
        ru: 'Пинг WebSocket',
        en: 'WebSocket ping'
    },
    "ping.wsstatus": {
        ru: 'Статус WebSocket',
        en: 'WebSocket status'
    },
    "ping.uptime": {
        ru: 'Время работы бота',
        en: 'Uptime'
    },
    "ping.memory": {
        ru: 'Использования памяти',
        en: 'Memory usage'
    },
    "ping.gotov": {
        ru: 'Готов',
        en: 'Done'
    },
    "ping.podkl": {
        ru: 'Подключается',
        en: 'Connecting'
    },
    "ping.vozob": {
        ru: 'Возобновляется',
        en: 'Resumes'
    },
    "ping.indent": {
        ru: 'Индентификация',
        en: 'Indentification'
    },
    "ping.ozhidguild": {
        ru: 'Ожидание гильдий',
        en: 'Waiting for guilds'
    },
    "ping.ozhidotv": {
        ru: 'Ожидание ответа',
        en: 'Waiting for answer'
    },
    "ping.ozhidvos": {
        ru: 'Ожидание восстановления',
        en: 'Waiting for recovery'
    },
    "ping.otkl": {
        ru: 'Отключен',
        en: 'Disconnected'
    },
    "ping.ozh": {
        ru: 'Ожидание',
        en: 'Waiting'
    },
    "ping.podklala": {
        ru: 'Подключение',
        en: 'Connecting'
    },
    "ping.otkllla": {
        ru: 'Отключение',
        en: 'Disconnecting'
    },
    "ping.none": {
        ru: 'Неизвестно ❌',
        en: 'None ❌'
    },
    "ping.pingign": {
        ru: 'Пингую...',
        en: 'Pinging...'
    },
    "ping.d": {
        ru: 'Д',
        en: 'D'
    },
    "ping.h": {
        ru: 'Ч',
        en: 'H'
    },
    "ping.m": {
        ru: 'М',
        en: 'M'
    },
    "ping.s": {
        ru: 'С',
        en: 'S'
    },

    // BanCommand
    "ban": {
        ru: "{member} был успешно заблокирован модератором {moder}!",
        en: "{member} has been successfully banned by moderator {moder}!"
    },
    "banNoMember": {
        ru: "Участник не найден!",
        en: "Member is not found!"
    },
    "banNoPermsUser": {
        ru: "У вас нет права: `Блокировать участников`!",
        en: "You don't have permission: `Ban members`!"
    },
    "banRole": {
        ru: "Я не могу заблокировать этого пользователя, так как: его роль является выше моей или индетична.",
        en: "I can't ban this member, because: his role is higher than mine or indetical."
    },
    "banErr": {
        ru: "Произошла ошибка, попробуйте еще раз.",
        en: "An error occurred, please try again."
    },
    "banRErr": {
        ru: "Причина не может длинее 512 символов.",
        en: "The reason cannot be longer than 512 characters."
    },
    "banDM": {
        ru: "Вы были заблокированы на сервере {guild} модератором {mod} с причиной: \`{reason}\`.",
        en: "You have been banned from {guild} by moderator {mod} with reason: \`{reason}\`."
    },
    "banAble": {
        ru: "Этот участник не может быть заблокирован.",
        en: "This user cannot be banned."
    },
    "banNoReason": {
        ru: "Причина не указана.",
        en: "No reason provided."
    },
    "banCantBot": {
        ru: "Я не могу заблокировать самого себя!",
        en: "I can't ban myself!"
    },
    "banCantSelf": {
        ru: "Вы не можете заблокировать самого себя!",
        en: "You can't ban yourself!"
    },
    // KickCommand
    "kick": {
        ru: "{member} был успешно выгнан модератором {moder}!",
        en: "{member} has been successfully kicked by moderator {moder}!"
    },
    "kickNoMember": {
        ru: "Участник не найден!",
        en: "Member is not found!"
    },
    "kickNoPermsUser": {
        ru: "У вас нет права: `Выгонять участников`!",
        en: "You don't have permission: `Kick members`!"
    },
    "kickRole": {
        ru: "Я не могу выгнать этого пользователя, так как: его роль является выше моей или индетична.",
        en: "I can't kick this member, because: his role is higher than mine or indetical."
    },
    "kickErr": {
        ru: "Произошла ошибка, попробуйте еще раз.",
        en: "An error occurred, please try again."
    },
    "kickNoReason": {
        ru: "Причина не указана.",
        en: "No reason provided."
    },
    "kickCantBot": {
        ru: "Я не могу выгнать самого себя!",
        en: "I can't ban myself!"
    },
    "kickCantSelf": {
        ru: "Вы не можете выгнать самого себя!",
        en: "You can't ban yourself!"
    },

    // configcmd
    "config.lang": {
        ru: "Русский :flag_ru:",
        en: "English :flag_us:"
    },
    "config.title": {
        ru: "Настройки Бота",
        en: "Bot Settings"
    },
    "config.langa": {
        ru: "Язык бота: {LAN}\n\nЛоггирование: {is}",
        en: "Bot language: {LAN}\n\nLogging: {is}"
    },
    "config.istrue": {
        ru: 'Включено',
        en: 'Enabled'
    },
    "config.isfalse": {
        ru: 'Выключено',
        en: 'Disabled'
    },


    "help.admin": {
        ru: 'Да',
        en: 'Yes'
    },
    "help.info": {
        ru: '📚 Информация',
        en: '📚 Information'
    },
    "help.utility": {
        ru: '♨️ Утилиты',
        en: '♨️ Utilities'
    },
    "help.dev": {
        ru: '🛠️ Для разработчиков',
        en: '🛠️ For developers'
    },
    "help.fun": {
        ru: '😄 Развлечения',
        en: '😄 Fun'
    },
    "help.nsfw": {
        ru: '🔞 NSFW',
        en: '🔞 NSFW'
    },
    "help.mod": {
        ru: '🪓 Модерация',
        en: '🪓 Mod'
    },
    // HelpCMD
    "help.placeholder": {
        ru: 'Показать?',
        en: 'Show?'
    },
    "help.menu": {
        ru: 'Меню помощи',
        en: 'Help menu'
    },
    "help.description": {
        ru: 'Выберите категорию из выпадающего меню чтобы увидеть команды.\nЕсли вы увидели баг, просим сообщить о нем на нашем [портале](https://discord.gg/EFhQQzH5Bh)',
        en: 'Select a category from dropdown menu to view commands.\nIf you saw issue, please inform about it on our [portal](https://discord.gg/EFhQQzH5Bh)'
    },
    "help.description2": {
        ru: 'Список всех команд в этой категории.',
        en: 'List of all commands in this category.'
    },
    "help.query.cmd": {
        ru: 'Команда: \`/{cmd}\`',
        en: 'Command: \`/{cmd}\`'
    },
    "help.query.cmd.no": {
        ru: 'Не имеет описания.',
        en: 'No description avaible.'
    },
    "help.query.cmd.nocmd": {
        ru: 'Такой команды не существует. Проверить список: \`/help\`',
        en: 'There\'s no command avaible. Check list: \`/help\`'
    },
    "help.query.cmd.err": {
        ru: 'Ошибка в поиске меню помощи!',
        en: 'Error in help menu search!'
    },


    // commandHandler
    "cmdhand.timeout": {
        ru: 'Пожалуйста подождите {time} секунд чтобы использовать эту команду!',
        en: 'Please wait another {time} seconds to use this command!'
    },
    "cmdhand.cmd": {
        ru: 'Команда не найдена!',
        en: 'Command doesn\'t exist!'
    },
    "cmd.config.desc": {
        ru: 'Показывает конфигурацию бота.',
        en: 'Shows the bot configuration.'
    },
    "cmd.language.desc": {
        ru: 'Изменить язык бота.',
        en: 'Change the bot language.'
    },
    "cmd.help.desc": {
        ru: 'Список всех команд бота.',
        en: 'List of all bot commands.'
    },
    "cmd.helpa.desc": {
        ru: 'Список всех команд бота.',
        en: 'List of all bot commands.'
    },
    "cmd.ping.desc": {
        ru: 'Отвечает Понг!',
        en: 'Replies with Pong!'
    },
    "cmd.logs.desc": {
        ru: 'Установить логи.',
        en: 'Set logs.'
    },
    "cmd.random-number.desc": {
        ru: 'Возвращает случайное число.',
        en: 'Returns a random number.'
    },
    "cmd.random-color.desc": {
        ru: 'Возвращает случайный цвет.',
        en: 'Returns a random color.'
    },
    "cmd.morse.desc": {
        ru: 'Перевести текст в Азбуку Морзе.',
        en: 'Transform text to morse code.'
    },
    "cmd.flipcoin.desc": {
        ru: 'Подбросить монетку.',
        en: 'Flip a coin.'
    },
    "cmd.block.desc": {
        ru: 'Перевести текст в блоки.',
        en: 'Transform text to block text.'
    },
    "cmd.ascii.desc": {
        ru: 'Перевести текст в ascii.',
        en: 'Transform text to ascii.'
    },
    "cmd.advice.desc": {
        ru: 'Дает тебе совет.',
        en: 'Gives you advice.'
    },
    "cmd.iq.desc": {
        ru: 'Получите оценку IQ.',
        en: 'Get an IQ score returned.'
    },

    //iqcmd
    "iq.is": {
        ru: 'Ваш IQ: {iq}',
        en: 'Your IQ: {iq}'
    },
    "iq.test": {
        ru: 'IQ Тест',
        en: ''
    },

    // asciicmd
    "ascii.err": {
        ru: 'Нельзя писать на ином языке кроме Английского.',
        en: 'It is not allowed to write in any language other than English.'
    },

    // blockcmd
    "block.warning": {
        ru: '⚠️ **ИСПОЛЬЗУЙТЕ ТОЛЬКО АНГЛИЙСКИЙ**',
        en: '⚠️ **USE ONLY ENGLISH**'
    },

    // flipcoincmd
    "flipcoin.tails": {
        ru: 'Вы приземлились на Решку',
        en: 'You landed on Tails'
    },
    "flipcoin.heads": {
        ru: 'Вы приземлились на Орла',
        en: 'You landed on Heads'
    },
    "flipcoin.did": {
        ru: 'Подбросить монетку',
        en: 'Flip Coin'
    },

    // morsecmd
    "morse.und": {
        ru: 'Этот текст не поддерживается',
        en: 'That text is not supported'
    },

    // LogsCMD
    "logs.enable.error": {
        ru: 'Произошла ошибка!',
        en: 'An occured error!'
    },
    "logs.enable.error.desc": {
        ru: 'Что-то произошло не так, попробуйте ещё раз!',
        en: 'Something went wrong, try again!'
    },
    "logs.enable.success": {
        ru: 'Успешно!',
        en: 'Successfully!'
    },
    "logs.enable.tochannel": {
        ru: 'Логи установлены в {channel}!',
        en: 'Logs installed to {channel}'
    },
    "logs.disable.success": {
        ru: 'Успешно!',
        en: 'Successfully!'
    },
    "logs.disable.disabled": {
        ru: 'Логи успешно выключены.',
        en: 'Logs successfully disabled.'
    },


    // logs
    "logs.title": {
        ru: 'Логи',
        en: 'Logs'
    },
    "logs.setlang.changed": {
        ru: '{member} изменил язык бота.',
        en: '{member} has been changed bot language.'
    },
    "logs.logs.enabledby": {
        ru: '{member} включил логи.',
        en: '{member} has been enabled logs.'
    },

    "channel.created.msg": {
        ru: '{channel_type}: "**{channel}**" был создан.',
        en: '{channel_type}: "**{channel}**" was created.'
    },
    "channel.created": {
        ru: 'Канал/Категория созданы',
        en: 'Channel/Category created'
    },
    "channel.deleted.msg": {
        ru: '{channel_type}: "**{channel}**" был удален(а).',
        en: '{channel_type}: "**{channel}**" was deleted.'
    },
    "channel.deleted": {
        ru: 'Канал/Категория удалены',
        en: 'Channel/Category deleted'
    },
    "channel.updated.msg": {
        ru: '{channel_type}: "**{channel}**" был(а) переименован(а) на "**{new_channel}**".',
        en: '{channel_type}: "**{channel}**" was updated to "**{new_channel}**".'
    },
    "channel.updated": {
        ru: 'Канал/Категория обновлены',
        en: 'Channel/Category updated'
    },
    "channel.category": {
        ru: 'Категория',
        en: 'Category'
    },
    "channel.channel": {
        ru: 'Канал',
        en: 'Channel'
    },
    "emoji.created.msg": {
        ru: 'Эмодзи: {emoji} было создано',
        en: 'Emoji: {emoji} was created'
    },
    "emoji.created": {
        ru: 'Новое Эмодзи создано',
        en: 'New Emoji created'
    },
    "emoji.deleted.msg": {
        ru: 'Эмодзи: {emoji} было создано',
        en: 'Emoji: {emoji} was created'
    },
    "emoji.deleted": {
        ru: 'Эмодзи удалено',
        en: 'Emoji deleted'
    },
    "emoji.updated.msg": {
        ru: 'Эмодзи: **{emoji_name}** было переименовано на **{new_emoji}** ({emoji})',
        en: 'Emoji: **{emoji_name}** was renamed to **{new_emoji}** ({emoji})'
    },
    "emoji.updated": {
        ru: 'Эмодзи было обновлено',
        en: 'Emoji updated'
    },

    "sticker.created.msg": {
        ru: 'Стикер: {sticker} был создано',
        en: 'Sticker: {sticker} was created'
    },
    "sticker.created": {
        ru: 'Новый Стикер создан',
        en: 'New Sticker created'
    },
    "sticker.deleted.msg": {
        ru: 'Стикер: {sticker} был создан',
        en: 'Sticker: {sticker} was created'
    },
    "sticker.deleted": {
        ru: 'Стикер удален',
        en: 'Sticker deleted'
    },
    "sticker.updated.msg": {
        ru: 'Стикер: **{sticker_name}** был переименован на **{sticker_emoji}** ({sticker})',
        en: 'Sticker: **{sticker_name}** was renamed to **{sticker_emoji}** ({sticker})'
    },
    "sticker.updated": {
        ru: 'Стикер был обновлен',
        en: 'Sticker updated'
    },

    "message.updated": {
        ru: 'Сообщение было обновлено',
        en: 'Message updated'
    },
    "message.updated.msg": {
        ru: 'Сообщение от {author} было изменено [перейти на сообщение]({msglink})',
        en: 'Message by {author} was edited [jump to message]({msglink})'
    },
    "message.updated.old": {
        ru: 'Старое сообщение',
        en: 'Old message'
    },
    "message.updated.new": {
        ru: 'Новое сообщение',
        en: 'New message'
    },
    "message.deleted": {
        ru: 'Сообщение удалено',
        en: 'Message deleted'
    },
    "message.deleted.msg": {
        ru: '**Сообщение**\n{message}\nбыло удалено в канале: {channel}',
        en: '**Message**\n{message}\nhas been deleted in channel: {channel}'
    },
    "message.deleted.sec": {
        ru: 'Сообщение \`Вложение изображения было удалено {message}\`\nбыло удалено в канале {channel}',
        en: 'Message \`an image attachment was deleted {message}\`\nwas deleted in {channel}'
    },

    "automod.created.msg": {
        ru: '**Правило автомодерации**\n{rule}\nбыло создано',
        en: '**Automod rule**\n{rule}\nwas created'
    },
    "automod.created": {
        ru: 'Новое Правило Автомодерации создано',
        en: 'New Automod Rule created'
    },
    "automod.deleted.msg": {
        ru: '**Правило автомодерации**\n{rule}\nбыло удалено',
        en: '**Automod rule**\n{rule}\nбыло удалено'
    },
    "automod.deleted": {
        ru: 'Правило автомодерации удалено',
        en: 'Automod rule deleted'
    },
    "automod.updated.msg": {
        ru: '**Правило автомодерации**\n{oldRule}\nбыло изменено на\n{newRule}',
        en: '**Automod rule**\n{oldRule}\nwas edited to\n{newRule}'
    },
    "automod.updated": {
        ru: 'Правило автомодерации обновлено',
        en: 'Automod rule updated'
    },
    "automod.none": {
        ru: 'Неизвестно',
        en: 'Unknown'
    },

    "guildbanadd.notfound": {
        ru: 'Не найден',
        en: 'Not found'
    },
    "guildbanadd.memberbanned": {
        ru: 'Участник забанен',
        en: 'Member banned'
    },
    "guildbanadd.bannedmember": {
        ru: 'Забаненный участник',
        en: 'Banned member'
    },
    "guildmemberadd.title": {
        ru: 'Новый участник',
        en: 'New member'
    },
    "guildmemberremove.title": {
        ru: 'Участник вышел',
        en: 'Member left'
    },
    "guildrolecreate.title": {
        ru: 'Новая роль создана',
        en: 'New role created'
    },
    "guildroledelete.title": {
        ru: 'Роль удалена',
        en: 'Role deleted'
    },
    "guildroleupdate.title": {
        ru: 'Роль изменена',
        en: 'Role updated'
    },
    "guildroleupdate.color": {
        ru: 'Роль: **{newRoleName}**, цвет: **{oldRole}** был изменен на **{newRole}** ({newRoleTag})',
        en: 'Role: **{newRoleName}**, color: **{oldRole}** was recolored to **{newRole}** ({newRoleTag})'
    },
    "guildroleupdate.name": {
        ru: 'Роль: **{oldRole}** была переименована на **{newRole}** ({newRoleTag})',
        en: 'Role: **{oldRole}** was renamed to **{newRole}** ({newRoleTag})'
    },

    "channelpins.updated": {
        ru: 'Закрепления канала изменены',
        en: 'Channel pins updated'
    },
    "channelpins.updated.msg": {
        ru: 'Закпреления в канале **{channel}** ({chan}) `[{date}]` были изменены',
        en: 'Pins in channel **{channel}** ({chan}) `[{date}]` was updated'
    },

    "integration.updated": {
        ru: 'Интеграции сервера изменены',
        en: 'Server\'s integration updated'
    },
    "integration.updated.msg": {
        ru: 'Количество интеграций: **{size}**',
        en: 'Integration size: **{size}**'
    },

    "guildmember.updated": {
        ru: 'Профиль пользователя изменен',
        en: 'Member updated'
    },

    "guildscheduledevent.created": {
        ru: 'Событие запланированно',
        en: 'Event scheduled'
    },
    "guildscheduledevent.created.msg": {
        ru: 'Событие\n**{name}**\n**{description}**\nназначено на {time} в {channel}\nСоздатель: {creator}`{creatorId}`',
        en: 'Event\n**{name}**\n**{description}**\nappointed on {time} in {channel}\nCreator: {creator}`{creatorId}`'
    },
    "guildscheduledevent.deleted": {
        ru: 'Событие удалено',
        en: 'Event deleted'
    },
    "guildscheduledevent.deleted.msg": {
        ru: 'Событие **{name}** было удалено',
        en: 'Event **{name}** was deleted'
    },
    "guildscheduledevent.updated": {
        ru: 'Событие изменено',
        en: 'Event updated'
    },
    "guildscheduledevent.updated.msg": {
        ru: 'Событие **{name}** было изменено',
        en: 'Event **{name}** was updated'
    },
    
    "guildScheduledEvent.useradd": {
        ru: 'Пользователь подключился к запланированному событию',
        en: 'User connected to scheduled event'
    },
    "guildScheduledEvent.useradd.msg": {
        ru: 'Пользователь **{membertag}** ({member}) `{memberid}` подключился к запланированному событию **{eventname}**',
        en: 'User **{membertag}*8 ({member}) `{memberid}` connected to scheduled event **{eventname}**'
    },
    "guildScheduledEvent.userrem": {
        ru: 'Пользователь подключился к запланированному событию',
        en: 'User connected to scheduled event'
    },
    "guildScheduledEvent.userrem.msg": {
        ru: 'Пользователь **{membertag}** ({member}) `{memberid}` отключился от запланированного события **{eventname}**',
        en: 'User **{membertag}*8 ({member}) `{memberid}` disconnected from scheduled event **{eventname}**'
    },

    "inviteCreate": {
        ru: 'Новое приглашение создано',
        en: 'New invite created'
    },
    "inviteCreate.msg": {
        ru: 'Создал: {member}\n\n[ссылка]({url})',
        en: 'Created by: {member}\n\n[link]({url})'
    },
    "inviteDelete": {
        ru: 'Приглашение удалено',
        en: 'Invite deleted'
    },
    "inviteDelete.msg": {
        ru: '[ссылка]({url})',
        en: '[link]({url})'
    },

    "thread.created.msg": {
        ru: 'Ветка **{thname}** ({thchan}) была создана {thown}',
        en: 'Thread **{thname}** ({thchan}) was created by {thown}'
    },
    "thread.created": {
        ru: 'Новая ветка создана',
        en: 'New thread created'
    },
    "thread.deleted.msg": {
        ru: 'Ветка **{thname}** была удалена',
        en: 'Thread **{thname}** was deleted'
    },
    "thread.deleted": {
        ru: 'Ветка удалена',
        en: 'Thread deleted'
    },
    "thread.updated": {
        ru: 'Ветка обновлена',
        en: 'Thread updated'
    },

} as const
export const lang = new I18n({
    data: translate,
    registerLangs: ["ru", "en"],
    baseLang: "en",
    filters: {
        "upper": (value) => {
            return value.toUpperCase()
        }
    }
})
export default translate