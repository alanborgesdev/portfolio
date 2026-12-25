// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useContactForm } from './useContactForm';

type Hook = { current: ReturnType<typeof useContactForm> };

const validData = {
  name: 'Maria Silva',
  email: 'maria@exemplo.com',
  message: 'Olá, gostaria de conversar sobre uma vaga.',
};

const fillForm = (result: Hook, data: typeof validData) => {
  act(() => {
    Object.entries(data).forEach(([name, value]) => {
      result.current.handleChange({
        target: { name, value },
      } as React.ChangeEvent<HTMLInputElement>);
    });
  });
};

describe('useContactForm', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('mostra erros e não envia quando os campos estão vazios', async () => {
    const { result } = renderHook(() => useContactForm());

    let response;
    await act(async () => {
      response = await result.current.submitForm();
    });

    expect(response).toMatchObject({ success: false });
    expect(result.current.errors).toEqual({
      name: 'Nome é obrigatório',
      email: 'Email é obrigatório',
      message: 'Mensagem é obrigatória',
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('mostra erro quando o e-mail é inválido', async () => {
    const { result } = renderHook(() => useContactForm());
    fillForm(result, { ...validData, email: 'maria@exemplo' });

    await act(async () => {
      await result.current.submitForm();
    });

    expect(result.current.errors).toEqual({ email: 'Email inválido' });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('limpa o formulário após o envio com sucesso', async () => {
    fetchMock.mockResolvedValue({ json: async () => ({ success: true }) });
    const { result } = renderHook(() => useContactForm());
    fillForm(result, validData);

    let response;
    await act(async () => {
      response = await result.current.submitForm();
    });

    expect(response).toEqual({ success: true });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(result.current.formData).toEqual({ name: '', email: '', message: '' });
  });
});
