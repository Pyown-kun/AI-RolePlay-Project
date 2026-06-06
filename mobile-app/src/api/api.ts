import api from './axios'

export const sendChat = async (
  message: string,
) => {
  try {
    const response = await api.post(
      '/chat',
      {
        message,
      },
    )

    return response.data
  } catch (error: any) {
    console.log('FULL ERROR', error)

    console.log(
      'MESSAGE:',
      error.message,
    )
    console.log(
      'RESPONSE:',
      error.response?.data,
    )
    console.log(
      'STATUS:',
      error.response?.status,
    )
  }
}