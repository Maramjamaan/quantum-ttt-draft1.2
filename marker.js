export function marker(sign, round, index) {
  return {
    sign,
    round,
    id: index
  };
}

export function Marker2Html(sign, round) {
  return `${sign}<sub>${round}</sub>`;
}

export function Html2Marker(btn) {
  const html = btn.innerHTML;
  const idstr = btn.id;
  let sign = '';
  let round = 0;

  if (html !== "") {
    const [s, rest] = html.split("<sub>");
    sign = s;
    round = parseInt(rest.split("</sub>")[0]);
  }

  const id = parseInt(idstr.split("_")[1]);
  return marker(sign, round, id);
}