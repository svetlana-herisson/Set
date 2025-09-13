import { Team } from "../heroSelection";

test('Add a hero for the first time', ()=>{
    const team = new Team();
    team.add('fencer')
    expect(team.toArray()).toEqual(['fencer']) // добаление первого персонажа
});

test('Add a hero a second time', ()=>{
    const team = new Team();
    team.add('fencer');
    expect(()=>team.add('fencer')).toThrow(); // Проверка на дублирование при добавлении одного персонажа
});

test('Add all the heroes', ()=>{
    const team = new Team();
    team.addAll('fencer','shooter','deamon')
    expect(team.toArray()).toEqual(['fencer','shooter','deamon'])  // Тест на добавдение всех героев
});

test('Add all the heroes twice', ()=>{
    const team = new Team();
    team.addAll('fencer', 'deamon', 'shooter'); // Добавляем героев в первый раз
    team.addAll('fencer', 'deamon'); // Добавляем дубликаты
    expect(team.toArray()).toEqual(['fencer', 'deamon', 'shooter']); // Дубликаты игнорируются
});