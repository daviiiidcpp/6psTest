import React, { useState, ReactElement } from "react";
import Select from "react-select";
import countryList from "react-select-country-list";
import CountryFlag from "react-country-flag";
import { PlusCircle, Trash2, ChevronDown, ChevronUp } from "lucide-react";

export default function PaymentTab() {
  const [openCardId, setOpenCardId] = useState<number | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [form, setForm] = useState({
    name: "",
    type: "",
    number: "",
    country: "",
  });

  const cardTypes = [
    { value: "Visa", label: "Visa" },
    { value: "Mastercard", label: "Mastercard" },
    { value: "American Express", label: "American Express" },
    { value: "Discover", label: "Discover" },
    { value: "Diners Club", label: "Diners Club" },
    { value: "JCB", label: "JCB" },
    { value: "UnionPay", label: "UnionPay" },
  ];

  type CountryOption = {
    value: string;
    label: ReactElement;
    code: string;
  };

  const countryOptions: CountryOption[] = countryList()
    .getData()
    .map((c) => ({
      value: c.value,
      label: (
        <span className="flex items-center gap-2 text-black">
          <CountryFlag
            countryCode={c.value}
            svg
            style={{ width: "1.5em", height: "1.5em" }}
          />
          <span>{c.label}</span>
        </span>
      ),
      code: c.value,
    }));

  const [cards, setCards] = useState([
    {
      id: 1,
      name: "Janez Novak",
      type: "Mastercard",
      number: "**** **** **** 1234",
      country: "SI",
      default: true,
    },
    {
      id: 2,
      name: "Ana Kovač",
      type: "Visa",
      number: "**** **** **** 5678",
      country: "SI",
      default: false,
    },
  ]);

  const handleAddCard = () => {
    if (!form.name || !form.type || !form.number || !form.country) {
      alert("Prosimo, izpolnite vsa polja.");
      return;
    }
    setCards([...cards, { ...form, id: Date.now(), default: false }]);
    setForm({ name: "", type: "", number: "", country: "" });
    setShowDialog(false);
  };

  const closeDialog = () => {
    setShowDialog(false);
    setForm({ name: "", type: "", number: "", country: "" });
  };

  const handleDelete = (id: number) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
  };

  const handleSetDefault = (id: number) => {
    setCards((prev) => prev.map((c) => ({ ...c, default: c.id === id })));
  };

  const DefaultCheckbox = ({
    checked,
    onChange,
    className = "",
  }: {
    checked: boolean;
    onChange: () => void;
    className?: string;
  }) => (
    <label
      className={`relative inline-flex items-center cursor-pointer ${className}`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer absolute w-full h-full opacity-0 cursor-pointer"
      />
      <span className="block w-5 h-5 border-2 border-slate-300 rounded bg-white flex items-center justify-center">
        {checked && <span className="w-3 h-3 bg-slate-400 rounded"></span>}
      </span>
    </label>
  );

  return (
    <div className="space-y-10 p-4 sm:p-10">
      <h2 className="text-2xl font-bold mb-8 text-slate-900">Plačila</h2>

      <div className="space-y-6 p-6 border border-slate-200 rounded-xl">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-800">
            Kreditne kartice
          </h3>
          <button
            onClick={() => setShowDialog(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#7EAAD3] hover:bg-[#6999c2] text-white font-medium rounded-lg transition-colors text-sm"
          >
            <PlusCircle className="w-4 h-4" />
            Dodaj kartico
          </button>
        </div>

        {cards.length === 0 ? (
          <div className="flex items-center justify-center py-6 text-slate-500">
            <p className="text-xl">¯\_(ツ)_/¯</p>
          </div>
        ) : (
          <div className="space-y-2">
            {/* Header */}
            <div className="hidden min-[900px]:grid grid-cols-[60px_1px_1fr_1px_1fr_1px_1fr_1px_1fr_1px_50px] gap-4 px-4 py-2 text-sm font-semibold text-slate-500 p-4">
              <span className="text-center">PRIVZETO</span>
              <span className="bg-slate-300 h-full"></span>
              <span className="text-center">IME</span>
              <span className="bg-slate-300 h-full"></span>
              <span className="text-center">VRSTA</span>
              <span className="bg-slate-300 h-full"></span>
              <span className="text-center">ŠTEVILKA</span>
              <span className="bg-slate-300 h-full"></span>
              <span className="text-center">DRŽAVA</span>
              <span className="bg-slate-300 h-full"></span>
              <span className="text-center">Dejanje</span>
            </div>

            {/* Rows */}
            {cards.map((card) => {
              const isExpanded = openCardId === card.id;
              return (
                <div
                  key={card.id}
                  className="min-[900px]:grid min-[900px]:grid-cols-[60px_1fr_1fr_1fr_1fr_50px] min-[900px]:gap-4 min-[900px]:items-center min-[900px]:p-4 flex flex-col gap-2 bg-slate-100 rounded-lg"
                >
                  {/* Mobile layout */}

                  <div className="min-[900px]:hidden p-2 bg-slate-100 rounded-lg">
                    <div
                      className="w-full flex items-center justify-between px-2 py-2 cursor-pointer"
                      onClick={() =>
                        setOpenCardId(openCardId === card.id ? null : card.id)
                      }
                    >
                      {/* Left side: Chevron + type + time */}
                      <div className="flex items-center gap-2">
                        <span>
                          <ChevronDown
                            className={`w-5 h-5 text-slate-600 transition-transform duration-300 ${
                              openCardId === card.id ? "rotate-180" : ""
                            }`}
                          />
                        </span>
                        <div className="flex flex-col">
                          <p className="text-black font-semibold">
                            {card.type}
                          </p>
                          <span className="text-xs text-slate-500">
                            {card.name}
                          </span>
                        </div>
                      </div>

                      {/* Right side: Trash */}
                      <button
                        className="p-1 text-red-500 hover:text-red-700 transition-colors flex items-center gap-1 ml-auto"
                        title="Izbriši"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(card.id);
                        }}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Expanded details */}
                    {openCardId === card.id && (
                      <div className="pt-2 space-y-2 border-t border-slate-200 mt-2 px-2 pb-2">
                        <div className="grid grid-cols-2 justify-items-center text-sm items-center">
                          <span className="text-slate-500">ID:</span>
                          <span className="text-black">{card.id}</span>
                        </div>

                        <div className="grid grid-cols-2 justify-items-center text-sm items-center">
                          <span className="text-slate-500">Ime imetnika:</span>
                          <span className="text-black">{card.name}</span>
                        </div>

                        <div className="grid grid-cols-2 justify-items-center text-sm items-center">
                          <span className="text-slate-500">Vrsta kartice:</span>
                          <span className="text-black">{card.type}</span>
                        </div>

                        <div className="grid grid-cols-2 justify-items-center text-sm items-center">
                          <span className="text-slate-500">Številka:</span>
                          <span className="text-black">{card.number}</span>
                        </div>

                        <div className="grid grid-cols-2 justify-items-center text-sm items-center">
                          <span className="text-slate-500">Država:</span>
                          <div className="flex items-center gap-2">
                            <CountryFlag
                              countryCode={card.country}
                              svg
                              style={{ width: "1.2em", height: "1.2em" }}
                            />
                            <span className="text-xs text-slate-600">
                              {card.country}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* <div className="min-[900px]:hidden  bg-white border border-slate-200 rounded-lg shadow-sm">
                    <div
                      className="flex items-center justify-between w-full px-3 py-3 bg-slate-100 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors"
                      onClick={() => setOpenCardId(isExpanded ? null : card.id)}
                    >
                      <div className="flex items-center gap-2 ">
                        <ChevronDown
                          className={`w-6 h-6 text-slate-700 flex-shrink-0 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                        <p className="text-sm font-semibold text-slate-900">{card.type}</p>
                      </div>
                      <button
                        className="p-1 text-red-500 hover:text-red-700 transition-colors flex items-center gap-1 ml-auto"
                        title="Izbriši"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(card.id);
                        }}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="pt-2 space-y-2 border-t border-slate-200  p-4 bg-slate-100 rounded-b-lg shadow-sm">
                        <div className="flex items-center justify-around gap-2">
                          <span className="text-xs text-slate-500">Privzeto</span>
                          <DefaultCheckbox checked={card.default} onChange={() => handleSetDefault(card.id)} />
                        </div>
                        <div className="flex items-center justify-around">
                          <p className="text-xs text-slate-500">Ime imetnika:</p>
                          <p className="text-sm text-black">{card.name}</p>
                        </div>
                        <div className="flex items-center justify-around">
                          <p className="text-xs text-slate-500">Vrsta kartice:</p>
                          <p className="text-sm text-black">{card.type}</p>
                        </div>
                        <div className="flex items-center justify-around">
                          <p className="text-xs text-slate-500">Številka:</p>
                          <p className="text-sm text-black">{card.number}</p>
                        </div>
                        <div className="flex items-center justify-around">
                          <p className="text-xs text-slate-500">Država:</p>
                          <div className="flex items-center gap-2">
                            <CountryFlag countryCode={card.country} svg style={{ width: "1.2em", height: "1.2em" }} />
                            <span className="text-xs text-slate-600">{card.country}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>*/}

                  {/* Desktop layout */}
                  <div className="hidden min-[900px]:flex justify-center items-center ml-3">
                    <DefaultCheckbox
                      checked={card.default}
                      onChange={() => handleSetDefault(card.id)}
                    />
                  </div>
                  <p className="hidden min-[900px]:block text-sm text-black truncate text-center ml-7">
                    {card.name}
                  </p>
                  <p className="hidden min-[900px]:block text-sm text-black truncate text-center ml-2">
                    {card.type}
                  </p>
                  <p className="hidden min-[900px]:block text-sm text-black truncate text-center">
                    {card.number}
                  </p>
                  <div className="hidden min-[900px]:flex items-center justify-center text-sm text-black truncate text-center mr-5 gap-2">
                    <CountryFlag
                      countryCode={card.country}
                      svg
                      style={{ width: "1.2em", height: "1.2em" }}
                    />
                    <span>{card.country}</span>
                  </div>
                  <div className="hidden min-[900px]:flex justify-center mr-3">
                    <button
                      className="p-1 text-red-500 hover:text-red-700 transition-colors flex items-center gap-1"
                      title="Izbriši"
                      onClick={() => handleDelete(card.id)}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Add Card Dialog */}
        {showDialog && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                closeDialog();
              }
            }}
          >
            <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md relative mx-4">
              <button
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
                onClick={closeDialog}
                aria-label="Zapri"
              >
                ×
              </button>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pr-8">
                Nova kartica
              </h3>
              <div className="flex flex-col gap-3">
                <input
                  type="text"
                  placeholder="Ime imetnika"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-black"
                />
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white text-black"
                >
                  <option value="" disabled>
                    Izberi vrsto kartice
                  </option>
                  {cardTypes.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Številka kartice"
                  value={form.number}
                  onChange={(e) => setForm({ ...form, number: e.target.value })}
                  className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-black"
                />
                <Select
                  options={countryOptions}
                  value={
                    countryOptions.find((opt) => opt.value === form.country) ||
                    null
                  }
                  onChange={(opt) =>
                    setForm({ ...form, country: opt ? opt.value : "" })
                  }
                  placeholder="Izberi državo"
                  classNamePrefix="react-select"
                  styles={{
                    control: (base: any) => ({
                      ...base,
                      backgroundColor: "white",
                      borderColor: "#cbd5e1",
                      color: "black",
                    }),
                    singleValue: (base: any) => ({ ...base, color: "black" }),
                    option: (base: any) => ({ ...base, color: "black" }),
                  }}
                />
              </div>
              <div className="flex gap-3 justify-end mt-6">
                <button
                  className="px-4 py-2 bg-red-100 rounded-lg hover:bg-red-200 transition-colors text-red-700"
                  onClick={closeDialog}
                >
                  Prekliči
                </button>
                <button
                  className="px-4 py-2 bg-[#7EAAD3] text-white rounded-lg hover:bg-[#6999c2] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={handleAddCard}
                  disabled={
                    !form.name || !form.type || !form.number || !form.country
                  }
                >
                  Shrani
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
