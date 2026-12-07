import type { FormEvent } from 'react'

const fieldClassName =
  'mt-2 min-h-12 min-w-0 w-full rounded-lg border border-border bg-surface px-4 py-3 text-[15px] font-normal text-body outline-none transition-colors placeholder:text-muted hover:border-disabled focus:border-link focus:ring-2 focus:ring-link/20'

const labelClassName = 'block min-w-0 text-[15px] font-semibold text-primary'

const estados = [
  'AC',
  'AL',
  'AP',
  'AM',
  'BA',
  'CE',
  'DF',
  'ES',
  'GO',
  'MA',
  'MT',
  'MS',
  'MG',
  'PA',
  'PB',
  'PR',
  'PE',
  'PI',
  'RJ',
  'RN',
  'RS',
  'RO',
  'RR',
  'SC',
  'SP',
  'SE',
  'TO',
]

export interface SearchFormValues {
  cargo: string
  limite: string
  nome: string
  orgao: string
  uf: string
}

interface SearchFormProps {
  isLoading: boolean
  onSearch: (values: SearchFormValues) => void
}

export function SearchForm({ isLoading, onSearch }: SearchFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    onSearch({
      cargo: String(formData.get('cargo') ?? ''),
      limite: String(formData.get('limite') ?? ''),
      nome: String(formData.get('nome') ?? ''),
      orgao: String(formData.get('orgao') ?? ''),
      uf: String(formData.get('uf') ?? ''),
    })
  }

  return (
    <form
      aria-label="Filtros de busca"
      aria-busy={isLoading}
      className="mt-8 grid min-w-0 gap-5 rounded-panel border border-border bg-canvas p-5 md:grid-cols-2 md:p-6"
      onSubmit={handleSubmit}
    >
      <div className="min-w-0 md:col-span-2">
        <label className={labelClassName}>
          Nome
          <input
            aria-describedby="nome-ajuda"
            className={fieldClassName}
            name="nome"
            placeholder="Digite o nome"
            type="text"
          />
        </label>
        <p id="nome-ajuda" className="mt-2 text-xs leading-5 text-muted sm:text-sm">
          Digite o nome inteiro para busca exata. % vale por zero ou mais caracteres.
          PEDRO% exige Pedro no início. %ANA%SILVA% aceita texto antes de ANA,
          entre ANA e SILVA e após SILVA.
        </p>
      </div>

      <label className={labelClassName}>
        Limite da busca por similaridade
        <input
          className={fieldClassName}
          defaultValue="100"
          max="100"
          min="1"
          name="limite"
          type="number"
        />
      </label>

      <label className={labelClassName}>
        Cargo
        <input
          className={fieldClassName}
          name="cargo"
          placeholder="Digite o cargo"
          type="text"
        />
      </label>

      <label className={labelClassName}>
        UF
        <select
          className={`${fieldClassName} cursor-pointer`}
          defaultValue=""
          name="uf"
        >
          <option value="">Selecione a UF</option>
          {estados.map((estado) => (
            <option key={estado} value={estado}>
              {estado}
            </option>
          ))}
        </select>
      </label>

      <label className={labelClassName}>
        Órgão
        <input
          className={fieldClassName}
          name="orgao"
          placeholder="Digite o órgão"
          type="text"
        />
      </label>

      <div className="flex justify-end md:col-span-2">
        <button
          className="min-h-12 w-full rounded-pill bg-primary px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-link focus:ring-offset-2 disabled:cursor-wait disabled:bg-disabled sm:w-auto"
          disabled={isLoading}
          type="submit"
        >
          {isLoading ? 'Buscando...' : 'Buscar'}
        </button>
      </div>
    </form>
  )
}
