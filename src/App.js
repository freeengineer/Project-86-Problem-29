import { EnvelopeIcon, TrashIcon } from "@heroicons/react/20/solid";
import { useReducer, useState } from "react";

const initialState = {
  emails: [],
  error: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_EMAIL":
      return {
        ...state,
        emails: [...state.emails, action.payload],
        error: "",
      };
    case "REMOVE_EMAIL":
      return {
        ...state,
        emails: state.emails.filter((e) => e !== action.payload),
      };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

// Aşağıdaki InviteUsers bileşeni, e-posta ile ekip üyesi davet etme işlemini gerçekleştirmektedir.
// Ancak şu anda herhangi bir state yönetimi bulunmamaktadır ve bileşen kullanıcı etkileşimine tepki vermemektedir.
// Amacınız useReducer kullanarak tam işlevsel bir davet bileşeni oluşturmak ve kullanıcı geri bildirimini iyileştirmektir.

// ✅ useReducer kullanarak e-posta adreslerini array içinde saklayın ve eklenen her e-postayı listeleyin.
// ✅ Kullanıcı  e-posta adresi eklediğinde ekrana "Ekip üyesi eklendi" yerine, eklenen gerçek e-posta adresini gösterin.
// ✅ Kullanıcı yanlış formatta bir e-posta adresi girerse, input'un altına bir hata mesajı ekleyin (örn: "Geçersiz e-posta adresi").
// ✅ Kullanıcının aynı e-posta adresini iki kez eklemesini önleyin ve uyarı mesajı gösterin.
// ✅ Kullanıcı eklenen e-postaları tek tek silebilmeli. Bir çöp kutusu ikonu ekleyerek her eklenen e-posta için "Sil" butonu oluşturun.

// Bonus:
// ✨ Input alanının içini Tailwind'in before: ve after: pseudo-elementleriyle süsleyin (E-posta simgesi, animasyonlu bir underline).
// ✨ Kullanıcı hata mesajı aldığında input’un çerçevesi kırmızı renkte yanıp sönsün (animate-pulse).
// ✨ Eklenen e-posta adresleri için bir "etiket sistemi" oluşturun: Her e-posta adresi buton şeklinde bir etikete dönüştürülsün (bg-indigo-100 text-indigo-700 rounded-full px-2 py-1).
// ✨ Input alanı boşken buton disabled olsun ve opacity-50 cursor-not-allowed ile soluk görünsün.
// ✨ Kullanıcı bir e-posta eklediğinde, input alanı shake (titreme) animasyonu ile tepki versin (animate-wiggle gibi). ?????????????????????????
// ✨ Kullanıcı input'a tıklayınca, placeholder kaybolarak yukarı çıkacak şekilde bir efekt ekleyin (peer-placeholder-shown).  ????????????????????

export default function InviteUsers() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [input, setInput] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const email = input.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      dispatch({ type: "SET_ERROR", payload: "Geçersiz e-mail" });
      return;
    }

    if (state.emails.includes(email)) {
      dispatch({
        type: "SET_ERROR",
        payload: "Bu email zaten eklendi",
      });
      return;
    }

    dispatch({ type: "ADD_EMAIL", payload: email });
    setInput("");
  }

  return (
    <div className="mx-auto p-8 max-w-xl" id="box">
      <div>
        <Header />
        <form className="mt-6 flex" onSubmit={handleSubmit}>
          <label htmlFor="email" className="sr-only">
            E-mail adresiniz
          </label>

          <div className="relative w-full">
            <input
              type="email"
              name="email"
              id="email"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="E-posta giriniz"
              className={`pl-10
                          block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm
                          ring-1 ring-inset ${
                            state.error
                              ? "ring-red-500 animate-pulse"
                              : "ring-gray-300"
                          }
                          placeholder:text-gray-400 
                          focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6`}
            />
            <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400">
              ✉️
            </span>
            <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-indigo-600 transition-all duration-300 peer-focus:w-full"></span>
          </div>

          <button
            type="submit"
            disabled={!input.trim()}
            className={` ml-4 flex-shrink-0 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm
              hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600
              ${
                !input.trim()
                  ? "opacity-50 cursor-not-allowed hover:bg-indigo-600"
                  : ""
              }`}
          >
            Davetiye gönderin
          </button>
        </form>

        {state.error && (
          <p className="mt-2 text-sm text-red-500">{state.error}</p>
        )}
      </div>
      <div className="mt-10">
        {state.emails.length > 0 ? (
          <>
            <h3 className="text-sm font-medium text-gray-500">
              Eklenen ekip üyeleri:
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {state.emails.map((email) => (
                <div
                  key={email}
                  className="flex items-center bg-indigo-100 text-indigo-700 rounded-full px-2 py-1"
                >
                  <span className="mr-1">{email}</span>
                  <button
                    onClick={() =>
                      dispatch({ type: "REMOVE_EMAIL", payload: email })
                    }
                    className="text-red-500 hover:text-red-700 flex-shrink-0"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="text-sm text-gray-400">Henüz ekip üyesi eklenmedi.</p>
        )}
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="text-center">
      <EnvelopeIcon className="mx-auto h-12 w-12 text-gray-400" />
      <h2 className="mt-2 text-base font-semibold leading-6 text-gray-900">
        Ekip üyelerini davet edin
      </h2>
      <p className="mt-1 text-sm text-gray-500">
        Projenize henüz herhangi bir ekip üyesi eklemediniz. Projenin sahibi
        olarak, ekip üyesi izinlerini yönetebilirsiniz.
      </p>
    </div>
  );
}
