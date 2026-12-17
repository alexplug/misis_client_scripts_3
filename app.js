'use strict';

const form = document.querySelector('form');
const author = document.querySelector('#author');
const message = document.querySelector('#message');
const list = document.querySelector('ul');
const counter = document.querySelector('#count');
const lengthLabel = document.querySelector('#length');

function size(text) {
  return Array.from(text).length;
}

function updateCount() {
  const count = list.childElementCount;
  counter.textContent = String(count);
  document.querySelector('#empty').hidden = count > 0;
}

function showError(field, error) {
  document.getElementById(field.id + 'Error').textContent = error;
  field.setAttribute('aria-invalid', String(Boolean(error)));
}

function addComment(name, text) {
  const item = document.createElement('li');
  const header = document.createElement('div');
  const user = document.createElement('strong');
  const body = document.createElement('p');
  const time = document.createElement('time');
  const remove = document.createElement('button');

  user.textContent = name;
  body.textContent = text;
  const now = new Date();
  time.dateTime = now.toISOString();
  time.textContent = now.toLocaleTimeString('ru-RU', {hour: '2-digit', minute: '2-digit'});
  remove.type = 'button';
  remove.textContent = 'Удалить';
  remove.addEventListener('click', () => {
    item.remove();
    updateCount();
  });

  header.append(user, time);
  item.append(header, body, remove);
  list.prepend(item);
  updateCount();
}

author.addEventListener('input', () => showError(author, ''));
message.addEventListener('input', () => {
  showError(message, '');
  lengthLabel.textContent = size(message.value.trim()) + ' / 200';
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const name = author.value.trim();
  const text = message.value.trim();
  const badName = size(name) < 2 || size(name) > 30;
  const badText = !text || size(text) > 200;

  showError(author, badName ? 'Введите имя длиной от 2 до 30 символов.' : '');
  showError(message, badText ? 'Введите комментарий длиной от 1 до 200 символов.' : '');
  if (badName || badText) {
    (badName ? author : message).focus();
    return;
  }

  addComment(name, text);
  form.reset();
  lengthLabel.textContent = '0 / 200';
  author.focus();
});
